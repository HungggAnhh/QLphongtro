import React, { useContext, useEffect, useState } from "react";
import {
  Home,
  Key,
  Users,
  DollarSign,
  TrendingUp,
  Building,
} from "lucide-react";
import { useApp } from "../../context/AppContext";
import axios from "axios";

const Dashboard = () => {
  const { phongTro, khachTro, thanhToan } = useApp();

  const [soPhong, setSoPhong] = useState(0);
  const [phongDangThue, setPhongDangThue] = useState(0);
  const [tongKhach, setTongKhach] = useState(0);
  const [doanhThu, setDoanhThu] = useState(0);
  const [fetched, setFetched] = useState(false); // ✅ thêm flag

  useEffect(() => {
    // cập nhật số liệu phòng/khách
    setSoPhong(phongTro.length);
    setPhongDangThue(
      phongTro.filter((p) => p.trangThai === "Đang thuê").length
    );
    setTongKhach(khachTro.length);

    //console.log("[Dashboard] raw thanhToan (context) =", thanhToan);

    // helper lấy value theo list tên khả thi, có case-insensitive
    const getVal = (obj, candidates = []) => {
      if (!obj) return undefined;
      for (const c of candidates) {
        if (Object.prototype.hasOwnProperty.call(obj, c)) return obj[c];
      }
      // case-insensitive search
      const keys = Object.keys(obj || {});
      const lowerMap = keys.reduce((m, k) => ((m[k.toLowerCase()] = k), m), {});
      for (const c of candidates) {
        const kl = String(c).toLowerCase();
        if (lowerMap[kl]) return obj[lowerMap[kl]];
      }
      return undefined;
    };

    const parseMoney = (raw) => {
      if (raw == null) return 0;
      if (typeof raw === "number" && !isNaN(raw)) return Math.round(raw);
      const s = String(raw);
      // loại bỏ mọi ký tự không phải chữ số hoặc dấu '-'
      const digits = s.replace(/[^\d-]/g, "");
      if (digits === "") return 0;
      const n = parseInt(digits, 10);
      return isNaN(n) ? 0 : n;
    };

    const isPaid = (obj) => {
      const raw = getVal(obj, [
        "daThanhToan",
        "dathanhtoan",
        "trangThai",
        "trang_thai",
        "status",
        "paid",
        "isPaid",
      ]);
      if (raw === true || raw === 1) return true;
      if (raw === false || raw === 0) return false;
      if (typeof raw === "string") {
        const s = raw.trim().toLowerCase();
        if (
          [
            "đã thanh toán",
            "dathanhtoan",
            "da thanh toan",
            "paid",
            "true",
            "1",
          ].includes(s)
        )
          return true;
        if (
          [
            "chưa thanh toán",
            "chua thanh toan",
            "unpaid",
            "false",
            "0",
          ].includes(s)
        )
          return false;
      }
      return false;
    };

    const normalizeArray = (arr) =>
      (Array.isArray(arr) ? arr : []).map((it, idx) => {
        const soTienRaw = getVal(it, [
          "tongTien",
          "soTien",
          "so_tien",
          "tong_tien",
          "amount",
          "soTien_raw",
        ]);
        return {
          __orig: it,
          idx,
          maTt: getVal(it, ["maTt", "maTT", "matt", "id", "MaTT"]),
          maKt: getVal(it, ["maKt", "maKT", "makt", "ma_khach", "maKt"]),
          maPt: getVal(it, ["maPt", "maPhong", "ma_phong", "mapt"]),
          soTienRaw,
          tongTien: parseMoney(soTienRaw),
          daThanhToan: isPaid(it),
          keys: Object.keys(it || {}),
        };
      });

    const computeFrom = async (sourceArray) => {
      const normalized = normalizeArray(sourceArray);
      console.log("[Dashboard] normalized preview =", normalized.slice(0, 10));
      const totalPaid = normalized
        .filter((n) => n.daThanhToan)
        .reduce((acc, n) => acc + n.tongTien, 0);
      console.log("[Dashboard] totalPaid =", totalPaid);
      setDoanhThu(totalPaid);
    };

    // nếu context có dữ liệu nhưng tất cả tongTien = 0 (hoặc undefined) --> fetch trực tiếp
    const needFetchDirect = (() => {
      if (!thanhToan || thanhToan.length === 0) return true;
      // nếu any item có giá trị tiền > 0 thì không cần fetch
      const someHasAmount = thanhToan.some((it) => {
        const candidates = [
          "tongTien",
          "soTien",
          "so_tien",
          "tong_tien",
          "amount",
        ];
        for (const c of candidates) {
          if (getVal(it, [c]) != null && parseMoney(getVal(it, [c])) > 0)
            return true;
        }
        return false;
      });
      return !someHasAmount;
    })();

    if (!fetched) {
      // ✅ ngăn gọi lại vô hạn
      (async () => {
        if (needFetchDirect) {
          console.log(
            "[Dashboard] context thanhToan không có giá trị tiền -> fetch trực tiếp /api/thanh-toan"
          );
          try {
            const res = await axios.get("http://localhost:8080/api/thanh-toan");
            const apiData = res?.data ?? [];
            console.log("[Dashboard] fetched thanhToan from API =", apiData);
            await computeFrom(apiData);
          } catch (err) {
            console.error("[Dashboard] fetch /thanh-toan lỗi:", err);
            // fallback: vẫn thử compute từ context (nếu có)
            await computeFrom(thanhToan || []);
          }
        } else {
          // compute trực tiếp từ context
          await computeFrom(thanhToan || []);
        }
        setFetched(true); // ✅ đánh dấu đã fetch
      })();
    }
  }, [phongTro, khachTro, thanhToan, fetched]); // thêm fetched

  const cards = [
    {
      title: "Tổng số phòng",
      value: soPhong,
      icon: Home,
      gradient: "from-blue-500 to-blue-600",
      bgGradient: "from-blue-50 to-blue-100",
      darkBgGradient: "from-blue-900/20 to-blue-800/30",
      iconColor: "text-blue-600",
      darkIconColor: "dark:text-blue-400",
    },
    {
      title: "Phòng đang thuê",
      value: phongDangThue,
      icon: Key,
      gradient: "from-emerald-500 to-emerald-600",
      bgGradient: "from-emerald-50 to-emerald-100",
      darkBgGradient: "from-emerald-900/20 to-emerald-800/30",
      iconColor: "text-emerald-600",
      darkIconColor: "dark:text-emerald-400",
    },
    {
      title: "Tổng khách trọ",
      value: tongKhach,
      icon: Users,
      gradient: "from-amber-500 to-amber-600",
      bgGradient: "from-amber-50 to-amber-100",
      darkBgGradient: "from-amber-900/20 to-amber-800/30",
      iconColor: "text-amber-600",
      darkIconColor: "dark:text-amber-400",
    },
    {
      title: "Doanh thu đã thu",
      value: `${doanhThu.toLocaleString()} đ`,
      icon: DollarSign,
      gradient: "from-purple-500 to-purple-600",
      bgGradient: "from-purple-50 to-purple-100",
      darkBgGradient: "from-purple-900/20 to-purple-800/30",
      iconColor: "text-purple-600",
      darkIconColor: "dark:text-purple-400",
    },
  ];

  return (
    <section className="fade-in px-6 py-10 max-w-7xl mx-auto">
      {/* Header Section */}
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600">
            <Building className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
            Tổng quan hệ thống
          </h2>
        </div>
        <p className="text-gray-600 dark:text-gray-400 text-lg">
          Theo dõi và quản lý thông tin tổng quan về nhà trọ của bạn
        </p>
      </div>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {cards.map((card, index) => {
          const Icon = card.icon;
          return (
            <div
              key={index}
              className={`group relative overflow-hidden bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 dark:border-gray-700 hover:border-transparent hover:ring-2 hover:ring-offset-2 hover:ring-offset-white dark:hover:ring-offset-gray-900`}
              style={{
                "--hover-gradient": `linear-gradient(135deg, var(--tw-gradient-stops))`,
              }}
            >
              {/* Hover Border Effect - moved to pseudo-element */}
              <div
                className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${card.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10`}
              />

              {/* Background Pattern */}
              <div
                className="absolute inset-0 bg-gradient-to-br opacity-5 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none"
                style={{
                  backgroundImage: `radial-gradient(circle at 50% 50%, currentColor 1px, transparent 1px)`,
                  backgroundSize: "20px 20px",
                }}
              />

              {/* Content */}
              <div className="relative p-6 z-10">
                <div className="flex items-center justify-between mb-4">
                  <div
                    className={`p-3 rounded-2xl bg-gradient-to-br ${card.bgGradient} dark:bg-gradient-to-br ${card.darkBgGradient} group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon
                      className={`w-6 h-6 ${card.iconColor} ${card.darkIconColor}`}
                    />
                  </div>
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <TrendingUp className="w-4 h-4 text-green-500" />
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                    {card.title}
                  </h3>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white group-hover:scale-105 transition-transform duration-300">
                    {card.value}
                  </p>
                </div>

                {/* Decorative Elements */}
                <div
                  className="absolute top-0 right-0 w-20 h-20 rounded-full bg-gradient-to-br opacity-5 group-hover:opacity-10 transition-opacity duration-300 transform translate-x-8 -translate-y-8 pointer-events-none"
                  style={{
                    background: `linear-gradient(135deg, ${card.gradient
                      .replace("from-", "")
                      .replace("to-", ", ")})`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Additional Info Section */}
      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-2xl p-10 border border-indigo-100 dark:border-indigo-800">
        <div className="flex items-center gap-4 mb-4">
          <TrendingUp className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
          <h3 className="text-2xl font-semibold text-indigo-900 dark:text-indigo-100">
            Thống kê nhanh
          </h3>
        </div>
        <div className="grid grid-cols-3 md:grid-cols-3 gap-6 text-base">
          <div className="text-gray-700 dark:text-gray-300">
            <span className="font-medium">Tỷ lệ lấp đầy:</span>{" "}
            {soPhong > 0 ? ((phongDangThue / soPhong) * 100).toFixed(1) : 0}%
          </div>
          <div className="text-gray-700 dark:text-gray-300">
            <span className="font-medium">Phòng trống:</span>{" "}
            {soPhong - phongDangThue} phòng
          </div>
          <div className="text-gray-700 dark:text-gray-300">
            <span className="font-medium">Trung bình khách/phòng:</span>{" "}
            {phongDangThue > 0 ? (tongKhach / phongDangThue).toFixed(1) : 0}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;
