import React, { useEffect, useState } from "react";
import BASE_URL from "../../config";
import { useApp } from "../../context/AppContext";
import {
  FileText,
  FilePlus,
  Search,
  Filter,
  Calendar,
  DollarSign,
  CheckCircle,
  XCircle,
  User,
  Phone,
  TrendingUp,
  Calculator,
  Clock,
  Users,
} from "lucide-react";
import axios from "axios";

function HopDongThue() {
  const { khachTro } = useApp();
  const [hopDongs, setHopDongs] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [newHD, setNewHD] = useState({
    maHdt: "",
    maKt: "",
    ngayLap: "",
    tienCoc: 0,
    trangThai: "true",
  });
  const authHeader = () => {
    const token = localStorage.getItem("token");
    return token ? { Authorization: `Bearer ${token}` } : {};
  };
  useEffect(() => {
    axios
      .get(`${BASE_URL}/api/hop-dong-thue`, { headers: { ...authHeader() } })
      .then((res) => {
        const list = Array.isArray(res.data) ? res.data : res.data?.content ?? [];
        const formatted = list.map((hd) => ({
          ...hd,
          trangThai: hd.trangThai ? "Đang hiệu lực" : "Kết thúc",
        }));
        setHopDongs(formatted);
      })
      .catch((err) => console.error("Lỗi khi tải hợp đồng:", err));
  }, []);
  const handleAdd = () => {
    if (!newHD.maHdt || !newHD.maKt || !newHD.ngayLap) {
      alert("Vui lòng nhập đầy đủ thông tin bắt buộc.");
      return;
    }

    const contractExists = hopDongs.some((hd) => hd.maHdt === newHD.maHdt);
    if (contractExists) {
      alert("Mã hợp đồng đã tồn tại.");
      return;
    }

    // ✅ Gửi đúng DTO BE (trangThai là boolean)
    const payload = {
      maHdt: newHD.maHdt.trim(),
      maKt: newHD.maKt.trim(),
      ngayLap: newHD.ngayLap,                         // "YYYY-MM-DD"
      tienCoc: Number(newHD.tienCoc || 0),
      trangThai:
        newHD.trangThai === true ||
        String(newHD.trangThai).toLowerCase().includes("đang"),
    };

    axios
      .post(`${BASE_URL}/api/hop-dong-thue`, payload, {
        headers: { "Content-Type": "application/json", ...authHeader() },
      })
      .then((res) => {
        const hd = res.data || payload;
        setHopDongs([
          ...hopDongs,
          { ...hd, trangThai: hd.trangThai ? "Đang hiệu lực" : "Kết thúc" },
        ]);
        setNewHD({
          maHdt: "",
          maKt: "",
          ngayLap: "",
          tienCoc: 0,
          trangThai: "Đang hiệu lực",
        });
      })
      .catch((err) => {
        console.error("Lỗi khi thêm hợp đồng:", err?.response?.data || err);
        alert(err?.response?.data?.message || "Thêm hợp đồng thất bại (500).");
      });

    setNewHD({
      maHdt: "",
      maKt: "",
      ngayLap: "",
      tienCoc: 0,
      trangThai: "Đang hiệu lực",
    });
  };

  const ketThuc = (maHdt) => {
    if (confirm("Bạn có chắc chắn muốn kết thúc hợp đồng này?")) {
      axios
        .put(`${BASE_URL}/api/hop-dong-thue/${maHdt}`, { trangThai: false }, { headers: { ...authHeader() } }, {
          trangThai: false,
        })

        .then(() => {
          setHopDongs(
            hopDongs.map((hd) =>
              hd.maHdt === maHdt ? { ...hd, trangThai: "Kết thúc" } : hd
            )
          );
        })
        .catch((err) => console.error("Lỗi khi kết thúc hợp đồng:", err));
    }
  };

  const kichHoat = (maHdt) => {
    axios
    axios.put(`${BASE_URL}/api/hop-dong-thue/${maHdt}`, { trangThai: true }, { headers: { ...authHeader() } }, {
      trangThai: true,
    })

      .then(() => {
        setHopDongs(
          hopDongs.map((hd) =>
            hd.maHdt === maHdt ? { ...hd, trangThai: "Đang hiệu lực" } : hd
          )
        );
      })
      .catch((err) => console.error("Lỗi khi kích hoạt hợp đồng:", err));
  };

  const getStatusBadge = (status) => {
    return status === "Đang hiệu lực" ? (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300">
        <div className="w-2 h-2 rounded-full bg-green-500"></div>
        Đang hiệu lực
      </span>
    ) : (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300">
        <div className="w-2 h-2 rounded-full bg-red-500"></div>
        Kết thúc
      </span>
    );
  };

  const getKhachName = (maKt) => {
    const khach = khachTro.find((k) => k.maKt === maKt);
    return khach ? khach.hoTen : maKt;
  };

  const getKhachPhone = (maKt) => {
    const khach = khachTro.find((k) => k.maKt === maKt);
    return khach?.sdt || khach?.soDienThoai || "";
  };

  const filteredHopDongs = hopDongs.filter((hd) => {
    const matchesSearch =
      (hd.maHdt || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
      (getKhachName(hd.maKt) || "")
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      (hd.maKt || "").toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      filterStatus === "all" || hd.trangThai === filterStatus;

    return matchesSearch && matchesStatus;
  });

  // Statistics
  const totalContracts = hopDongs.length;
  const activeContracts = hopDongs.filter(
    (hd) => hd.trangThai === "Đang hiệu lực"
  ).length;
  const endedContracts = hopDongs.filter(
    (hd) => hd.trangThai === "Kết thúc"
  ).length;
  const averageDeposit =
    hopDongs.length > 0
      ? hopDongs.reduce((sum, hd) => sum + hd.tienCoc, 0) / hopDongs.length
      : 0;

  return (
    <section className="fade-in px-6 py-10 max-w-7xl mx-auto">
      {/* Header Section */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600">
            <FileText className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
            Quản lý Hợp đồng thuê
          </h2>
        </div>
        <p className="text-gray-600 dark:text-gray-400 text-lg">
          Tạo mới và quản lý hợp đồng thuê trọ trong hệ thống
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm font-medium">Tổng hợp đồng</p>
              <p className="text-2xl font-bold">{totalContracts}</p>
            </div>
            <FileText className="w-8 h-8 text-blue-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm font-medium">
                Đang hiệu lực
              </p>
              <p className="text-2xl font-bold">{activeContracts}</p>
            </div>
            <TrendingUp className="w-8 h-8 text-green-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-500 to-pink-600 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-red-100 text-sm font-medium">Đã kết thúc</p>
              <p className="text-2xl font-bold">{endedContracts}</p>
            </div>
            <Clock className="w-8 h-8 text-red-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-yellow-500 to-orange-600 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-yellow-100 text-sm font-medium">Cọc TB</p>
              <p className="text-2xl font-bold">
                {averageDeposit.toLocaleString()}₫
              </p>
            </div>
            <Calculator className="w-8 h-8 text-yellow-200" />
          </div>
        </div>
      </div>

      {/* Add Contract Form */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 p-6 mb-8">
        <div className="flex items-center gap-2 mb-6">
          <FilePlus className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
            Tạo hợp đồng mới
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Mã hợp đồng *
            </label>
            <div className="relative">
              <FileText className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="VD: HD001"
                value={newHD.maHdt}
                onChange={(e) => setNewHD({ ...newHD, maHdt: e.target.value })}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Khách thuê *
            </label>
            <div className="relative">
              <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <select
                value={newHD.maKt}
                onChange={(e) => setNewHD({ ...newHD, maKt: e.target.value })}
                className="w-full pl-10 pr-8 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 appearance-none"
              >
                <option value="">Chọn khách thuê</option>
                {khachTro.map((k) => (
                  <option key={k.maKt} value={k.maKt}>
                    {k.hoTen} ({k.maKt})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Ngày lập *
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="date"
                value={newHD.ngayLap}
                onChange={(e) =>
                  setNewHD({ ...newHD, ngayLap: e.target.value })
                }
                className="w-full pl-10 pr-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Tiền cọc (VNĐ)
            </label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="number"
                placeholder="0"
                value={newHD.tienCoc}
                onChange={(e) =>
                  setNewHD({ ...newHD, tienCoc: e.target.value })
                }
                className="w-full pl-10 pr-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              />
            </div>
          </div>

          <div className="flex items-end">
            <button
              onClick={handleAdd}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold px-6 py-3 rounded-xl transition-all duration-200 transform hover:scale-105 hover:shadow-lg flex items-center justify-center gap-2"
            >
              <FilePlus className="w-4 h-4" />
              Tạo
            </button>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Tìm kiếm theo mã HĐ, tên khách, mã khách..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
            />
          </div>

          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full pl-10 pr-8 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 appearance-none"
            >
              <option value="all">Tất cả trạng thái</option>
              <option value="Đang hiệu lực">Đang hiệu lực</option>
              <option value="Kết thúc">Kết thúc</option>
            </select>
          </div>
        </div>
      </div>

      {/* Contracts Table */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden">
        <div className="p-6 border-b border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
              Danh sách hợp đồng ({filteredHopDongs.length})
            </h3>
            <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
              <TrendingUp className="w-4 h-4 text-green-500" />
              {activeContracts} hiệu lực |
              <Clock className="w-4 h-4 text-red-500" />
              {endedContracts} kết thúc
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-gray-50 dark:bg-gray-700/50">
              <tr>
                <th className="py-4 px-6 text-left text-sm font-semibold text-gray-600 dark:text-gray-300 border-b border-gray-200 dark:border-gray-600">
                  Thông tin hợp đồng
                </th>
                <th className="py-4 px-6 text-left text-sm font-semibold text-gray-600 dark:text-gray-300 border-b border-gray-200 dark:border-gray-600">
                  Khách thuê
                </th>
                <th className="py-4 px-6 text-center text-sm font-semibold text-gray-600 dark:text-gray-300 border-b border-gray-200 dark:border-gray-600">
                  Ngày lập
                </th>
                <th className="py-4 px-6 text-left text-sm font-semibold text-gray-600 dark:text-gray-300 border-b border-gray-200 dark:border-gray-600">
                  Tiền cọc
                </th>
                <th className="py-4 px-6 text-center text-sm font-semibold text-gray-600 dark:text-gray-300 border-b border-gray-200 dark:border-gray-600">
                  Trạng thái
                </th>
                <th className="py-4 px-6 text-right text-sm font-semibold text-gray-600 dark:text-gray-300 border-b border-gray-200 dark:border-gray-600">
                  Thao tác
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
              {filteredHopDongs.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-12">
                    <div className="flex flex-col items-center justify-center">
                      <FileText className="w-12 h-12 text-gray-300 dark:text-gray-600 mb-4" />
                      <p className="text-gray-500 dark:text-gray-400 text-lg">
                        {hopDongs.length === 0
                          ? "Chưa có hợp đồng nào."
                          : "Không tìm thấy hợp đồng phù hợp."}
                      </p>
                      {hopDongs.length === 0 && (
                        <p className="text-gray-400 dark:text-gray-500 text-sm mt-2">
                          Tạo hợp đồng đầu tiên để bắt đầu quản lý.
                        </p>
                      )}
                    </div>
                  </td>
                </tr>
              ) : (
                filteredHopDongs.map((hd) => (
                  <tr
                    key={hd.id || hd.maHdt}
                    className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors duration-200"
                  >
                    <td className="px-6 py-4 border-b border-gray-100 dark:border-gray-700">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                          <FileText className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                        </div>
                        <div>
                          <div className="font-semibold text-gray-900 dark:text-white">
                            {hd.maHdt}
                          </div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">
                            Hợp đồng thuê • {hd.ngayTao || "-"}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 border-b border-gray-100 dark:border-gray-700">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center">
                          <User className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                        </div>
                        <div>
                          <div className="font-medium text-gray-900 dark:text-white">
                            {getKhachName(hd.maKt)}
                          </div>
                          <div className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1">
                            <Phone className="w-3 h-3" />
                            {getKhachPhone(hd.maKt) || "Chưa cập nhật"}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center text-gray-700 dark:text-gray-300 border-b border-gray-100 dark:border-gray-700">
                      <div className="flex items-center justify-center gap-2">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        <span className="text-sm">
                          {hd.ngayLap ? new Date(hd.ngayLap).toLocaleDateString("vi-VN") : "-"}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 border-b border-gray-100 dark:border-gray-700">
                      <div className="flex items-center gap-2">
                        <DollarSign className="w-4 h-4 text-green-500" />
                        <span className="font-bold text-lg text-green-600 dark:text-green-400">
                          {parseFloat(hd.tienCoc).toLocaleString()} ₫
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center border-b border-gray-100 dark:border-gray-700">
                      {getStatusBadge(hd.trangThai)}
                    </td>
                    <td className="px-6 py-4 text-right border-b border-gray-100 dark:border-gray-700">
                      <div className="flex items-center justify-end gap-2">
                        {hd.trangThai === "Đang hiệu lực" ? (
                          <button
                            onClick={() => ketThuc(hd.maHdt)}
                            className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all duration-200"
                          >
                            <XCircle className="w-4 h-4" />
                            Kết thúc
                          </button>
                        ) : (
                          <button
                            onClick={() => kichHoat(hd.maHdt)}
                            className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-green-600 hover:text-green-700 dark:text-green-400 dark:hover:text-green-300 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg transition-all duration-200"
                          >
                            <CheckCircle className="w-4 h-4" />
                            Kích hoạt
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default HopDongThue;
