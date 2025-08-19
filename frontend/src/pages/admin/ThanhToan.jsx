import React, { useContext, useState, useEffect } from "react";
import {
  CreditCard,
  DollarSign,
  CheckCircle,
  Clock,
  Users,
  Plus,
  Search,
  Filter,
  Calendar,
  Wallet,
  TrendingUp,
  Receipt,
  User,
} from "lucide-react";
import axios from "axios";

// Mock AppContext for demo
const AppContext = React.createContext();
//const mockKhachTro = [];

const ThanhToan = () => {
  // Mock context data
  const [khachTro, setKhachTro] = useState([]);
  const [thanhToan, setThanhToan] = useState([]);

  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterMonth, setFilterMonth] = useState("all");

  const [newTT, setNewTT] = useState({
    maTt: "",
    maKt: "",
    maPt: "",
    thangNam: "",
    tienPhong: 0,
    tienDien: 0,
    tienNuoc: 0,
    tienDichVu: 0,
    tongTien: 0,
    daThanhToan: false,
    ngayThanhToan: null,
  });

  useEffect(() => {
    axios
      .get("http://localhost:8080/api/khach-tro")
      .then((res) => setKhachTro(res.data))
      .catch((err) => console.error(err));

    axios
      .get("http://localhost:8080/api/thanh-toan")
      .then((res) => setThanhToan(res.data))
      .catch((err) => console.error(err));
  }, []);

  // const handleAdd = () => {
  //   if (!newTT.maTt || !newTT.maKt || !newTT.thangNam || !newTT.tongTien) {
  //     alert('Vui lòng nhập đầy đủ thông tin bắt buộc.');
  //     return;
  //   }

  //   const khach = khachTro.find(k => k.maKt === newTT.maKt);
  //   if (!khach) {
  //     alert('Khách không tồn tại.');
  //     return;
  //   }

  //   const newPayment = {
  //     ...newTT,
  //     id: Date.now(),
  //     tenKhach: khach.hoTen,
  //     maPt: khach.maPt,
  //     tongTien: parseFloat(newTT.tongTien),
  //     ngayTao: new Date().toLocaleDateString('vi-VI')
  //   };

  //   setThanhToan([...thanhToan, newPayment]);
  //   setNewTT({
  //     maTt: '',
  //     maKt: '',
  //     thangNam: '',
  //     tongTien: 0,
  //     trangThai: 'Chưa thanh toán',
  //     ngayThanhToan: ''
  //   });
  // };
  const handleAdd = () => {
    if (!newTT.maTt || !newTT.maKt || !newTT.thangNam || !newTT.tongTien) {
      alert("Vui lòng nhập đầy đủ thông tin bắt buộc.");
      return;
    }

    const payload = {
      ...newTT,
      thangNam: newTT.thangNam + "-01", // gửi đúng định dạng yyyy-MM-dd
    };

    axios
      .post("http://localhost:8080/api/thanh-toan", payload)
      .then((res) => {
        setThanhToan([...thanhToan, res.data]);
        setNewTT({
          maTt: "",
          maKt: "",
          maPt: "",
          thangNam: "",
          tienPhong: 0,
          tienDien: 0,
          tienNuoc: 0,
          tienDichVu: 0,
          tongTien: 0,
          daThanhToan: false,
          ngayThanhToan: null,
        });
      })
      .catch((err) => console.error(err));
  };

  // const handleThanhToan = (maTt) => {
  //   if (confirm('Xác nhận đã thu tiền từ khách trọ?')) {
  //     const ngay = new Date().toLocaleDateString('vi-VI');
  //     setThanhToan(thanhToan.map(t =>
  //       t.maTt === maTt ? { ...t, trangThai: 'Đã thanh toán', ngayThanhToan: ngay } : t
  //     ));
  //   }
  // };
  const handleThanhToan = (maTt) => {
    if (window.confirm("Xác nhận đã thu tiền từ khách trọ?")) {
      const ngay = new Date().toISOString().split("T")[0];
      const tt = thanhToan.find((t) => t.maTt === maTt);

      axios
        .put(`http://localhost:8080/api/thanh-toan/${maTt}`, {
          ...tt,
          daThanhToan: true,
          ngayThanhToan: ngay,
        })
        .then((res) => {
          setThanhToan(thanhToan.map((t) => (t.maTt === maTt ? res.data : t)));
        })
        .catch((err) => console.error(err));
    }
  };

  // const getStatusBadge = (daThanhToan) => {
  //   return daThanhToan ? (
  //     <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
  //       <CheckCircle className="w-3 h-3" />
  //       Đã thanh toán
  //     </span>
  //   ) : (
  //     <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium bg-orange-100 text-orange-800">
  //       <Clock className="w-3 h-3" />
  //       Chưa thanh toán
  //     </span>
  //   );
  // };

  const getUniqueMonths = () => {
    const months = [...new Set(thanhToan.map((tt) => tt.thangNam))];
    return months.sort().reverse();
  };

  const filteredThanhToan = thanhToan.filter((tt) => {
    const matchesSearch =
      tt.maTt.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tt.maKt.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      filterStatus === "all" ||
      (filterStatus === "Đã thanh toán" && tt.daThanhToan) ||
      (filterStatus === "Chưa thanh toán" && !tt.daThanhToan);

    const matchesMonth = filterMonth === "all" || tt.thangNam === filterMonth;

    return matchesSearch && matchesStatus && matchesMonth;
  });

  // ✅ Thống kê
  const totalAmount = thanhToan.reduce((sum, tt) => sum + tt.tongTien, 0);
  const paidAmount = thanhToan
    .filter((tt) => tt.daThanhToan)
    .reduce((sum, tt) => sum + tt.tongTien, 0);
  const unpaidAmount = thanhToan
    .filter((tt) => !tt.daThanhToan)
    .reduce((sum, tt) => sum + tt.tongTien, 0);
  const paidCount = thanhToan.filter((tt) => tt.daThanhToan).length;
  const unpaidCount = thanhToan.filter((tt) => !tt.daThanhToan).length;

  const getStatusBadge = (status) => {
    return status ? (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
        <CheckCircle className="w-3 h-3" /> Đã thanh toán
      </span>
    ) : (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium bg-orange-100 text-orange-800">
        <Clock className="w-3 h-3" /> Chưa thanh toán
      </span>
    );
  };

  return (
    <section className="fade-in px-6 py-10 max-w-7xl mx-auto">
      {/* Header Section */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600">
            <CreditCard className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
            Quản lý Thanh toán
          </h2>
        </div>
        <p className="text-gray-600 dark:text-gray-400 text-lg">
          Theo dõi và quản lý các khoản thu tiền từ khách thuê trọ
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-indigo-100 text-sm font-medium">Tổng thu</p>
              <p className="text-2xl font-bold">
                {totalAmount.toLocaleString()} đ
              </p>
            </div>
            <Wallet className="w-8 h-8 text-indigo-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm font-medium">
                Đã thu ({paidCount})
              </p>
              <p className="text-2xl font-bold">
                {paidAmount.toLocaleString()} đ
              </p>
            </div>
            <CheckCircle className="w-8 h-8 text-green-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-100 text-sm font-medium">
                Chưa thu ({unpaidCount})
              </p>
              <p className="text-2xl font-bold">
                {unpaidAmount.toLocaleString()} đ
              </p>
            </div>
            <Clock className="w-8 h-8 text-orange-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-500 to-cyan-600 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm font-medium">Tỷ lệ thu</p>
              <p className="text-2xl font-bold">
                {thanhToan.length > 0
                  ? Math.round((paidCount / thanhToan.length) * 100)
                  : 0}
                %
              </p>
            </div>
            <TrendingUp className="w-8 h-8 text-blue-200" />
          </div>
        </div>
      </div>

      {/* Add Payment Form */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 p-6 mb-8">
        <div className="flex items-center gap-2 mb-6">
          <Plus className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
            Thêm thanh toán mới
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Mã thanh toán *
            </label>
            <div className="relative">
              <Receipt className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="VD: TT001"
                value={newTT.maTt}
                onChange={(e) => setNewTT({ ...newTT, maTt: e.target.value })}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Khách trọ *
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <select
                value={newTT.maKt}
                onChange={(e) => {
                  const selected = khachTro.find(
                    (k) => k.maKt === e.target.value
                  );
                  setNewTT({
                    ...newTT,
                    maKt: e.target.value,
                    maPt: selected ? selected.maPt : "",
                  });
                }}
                className="w-full pl-10 pr-8 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 appearance-none"
              >
                <option value="">Chọn khách trọ</option>
                {khachTro.map((k) => (
                  <option key={k.maKt} value={k.maKt}>
                    {k.hoTen} ({k.maPt})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Tháng *
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="month"
                value={newTT.thangNam}
                onChange={(e) =>
                  setNewTT({ ...newTT, thangNam: e.target.value })
                }
                className="w-full pl-10 pr-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Tổng tiền *
            </label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="number"
                placeholder="Số tiền cần thu"
                value={newTT.tongTien}
                onChange={(e) =>
                  setNewTT({ ...newTT, tongTien: e.target.value })
                }
                className="w-full pl-10 pr-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
              />
            </div>
          </div>

          <div className="flex items-end">
            <button
              onClick={handleAdd}
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold px-6 py-3 rounded-xl transition-all duration-200 transform hover:scale-105 hover:shadow-lg flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Thêm
            </button>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Tìm kiếm theo mã TT, tên khách, phòng..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
            />
          </div>

          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full pl-10 pr-8 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 appearance-none"
            >
              <option value="all">Tất cả trạng thái</option>
              <option value="Đã thanh toán">Đã thanh toán</option>
              <option value="Chưa thanh toán">Chưa thanh toán</option>
            </select>
          </div>

          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <select
              value={filterMonth}
              onChange={(e) => setFilterMonth(e.target.value)}
              className="w-full pl-10 pr-8 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 appearance-none"
            >
              <option value="all">Tất cả tháng</option>
              {getUniqueMonths().map((month) => (
                <option key={month} value={month}>
                  {new Date(month + "-01").toLocaleDateString("vi-VI", {
                    month: "long",
                    year: "numeric",
                  })}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Payments Table */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden">
        <div className="p-6 border-b border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
              Danh sách thanh toán ({filteredThanhToan.length})
            </h3>
            <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
              <CheckCircle className="w-4 h-4 text-green-500" />
              {paidCount} đã thu |
              <Clock className="w-4 h-4 text-orange-500" />
              {unpaidCount} chưa thu
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-gray-50 dark:bg-gray-700/50">
              <tr>
                <th className="py-4 px-6 text-left text-sm font-semibold text-gray-600 dark:text-gray-300 border-b border-gray-200 dark:border-gray-600">
                  Thông tin thanh toán
                </th>
                <th className="py-4 px-6 text-left text-sm font-semibold text-gray-600 dark:text-gray-300 border-b border-gray-200 dark:border-gray-600">
                  Khách trọ
                </th>
                <th className="py-4 px-6 text-left text-sm font-semibold text-gray-600 dark:text-gray-300 border-b border-gray-200 dark:border-gray-600">
                  Tháng
                </th>
                <th className="py-4 px-6 text-right text-sm font-semibold text-gray-600 dark:text-gray-300 border-b border-gray-200 dark:border-gray-600">
                  Số tiền
                </th>
                <th className="py-4 px-6 text-center text-sm font-semibold text-gray-600 dark:text-gray-300 border-b border-gray-200 dark:border-gray-600">
                  Trạng thái
                </th>
                <th className="py-4 px-6 text-center text-sm font-semibold text-gray-600 dark:text-gray-300 border-b border-gray-200 dark:border-gray-600">
                  Ngày thanh toán
                </th>
                <th className="py-4 px-6 text-right text-sm font-semibold text-gray-600 dark:text-gray-300 border-b border-gray-200 dark:border-gray-600">
                  Thao tác
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
              {filteredThanhToan.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center py-12">
                    <div className="flex flex-col items-center justify-center">
                      <CreditCard className="w-12 h-12 text-gray-300 dark:text-gray-600 mb-4" />
                      <p className="text-gray-500 dark:text-gray-400 text-lg">
                        {thanhToan.length === 0
                          ? "Chưa có thanh toán nào."
                          : "Không tìm thấy thanh toán phù hợp."}
                      </p>
                      {thanhToan.length === 0 && (
                        <p className="text-gray-400 dark:text-gray-500 text-sm mt-2">
                          Thêm thanh toán đầu tiên để bắt đầu quản lý.
                        </p>
                      )}
                    </div>
                  </td>
                </tr>
              ) : (
                filteredThanhToan.map((tt) => (
                  <tr
                    key={tt.id || tt.maTt}
                    className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors duration-200"
                  >
                    <td className="px-6 py-4 border-b border-gray-100 dark:border-gray-700">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center">
                          <Receipt className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                        </div>
                        <div>
                          <div className="font-semibold text-gray-900 dark:text-white">
                            #{tt.maTt}
                          </div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">
                            Tạo: {tt.ngayTao}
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
                            {tt.tenKhach}
                          </div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">
                            Phòng {tt.maPt}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-700 dark:text-gray-300 border-b border-gray-100 dark:border-gray-700">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        {new Date(tt.thangNam).toLocaleDateString("vi-VI", {
                          month: "long",
                          year: "numeric",
                        })}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right border-b border-gray-100 dark:border-gray-700">
                      <div className="font-bold text-lg text-indigo-600 dark:text-indigo-400">
                        {tt.tongTien.toLocaleString()} đ
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center border-b border-gray-100 dark:border-gray-700">
                      {getStatusBadge(tt.daThanhToan)}
                    </td>
                    <td className="px-6 py-4 text-center text-gray-700 dark:text-gray-300 border-b border-gray-100 dark:border-gray-700">
                      {tt.ngayThanhToan
                        ? new Date(tt.ngayThanhToan).toLocaleDateString("vi-VI")
                        : "-"}
                    </td>
                    <td className="px-6 py-4 text-right border-b border-gray-100 dark:border-gray-700">
                      {/* {tt.daThanhToan === "Chưa thanh toán" ? (
                        <button
                          onClick={() => handleThanhToan(tt.maTt)}
                          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-green-600 hover:text-green-700 dark:text-green-400 dark:hover:text-green-300 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg transition-all duration-200"
                        >
                          <DollarSign className="w-4 h-4" />
                          Thu tiền
                        </button>
                      ) : (
                        <span className="text-gray-400 dark:text-gray-500 text-sm">
                          Đã hoàn thành
                        </span>
                      )} */}
                      {!tt.daThanhToan ? (
                        <button
                          onClick={() => handleThanhToan(tt.maTt)}
                          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-green-600 hover:text-green-700 dark:text-green-400 dark:hover:text-green-300 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg transition-all duration-200"
                        >
                          <DollarSign className="w-4 h-4" />
                          Thu tiền
                        </button>
                      ) : (
                        <span className="text-gray-400 dark:text-gray-500 text-sm">
                          Đã hoàn thành
                        </span>
                      )}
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

export default ThanhToan;
