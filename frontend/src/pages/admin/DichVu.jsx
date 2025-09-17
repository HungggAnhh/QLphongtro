import React, { useState, useEffect } from "react";
import axios from "axios";
import BASE_URL from "../../config";
import {
  Settings,
  Plus,
  Search,
  DollarSign,
  Package,
  Trash2,
  Star,
  Filter,
  TrendingUp,
  Calculator,
  Zap,
  Droplets,
} from "lucide-react";

const DichVu = () => {
  const [dichVu, setDichVu] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [newDV, setNewDV] = useState({
    maDv: "",
    tenDv: "",
    donGia: 0,
    donViTinh: "",
    moTa: "",
    trangThai: "Hoạt động",
  });

  // Lấy danh sách dịch vụ từ backend
  useEffect(() => {
    fetchDichVu();
  }, []);

  const fetchDichVu = () => {
    axios
      .get(`${BASE_URL}/api/dich-vu`)
      .then((res) => {
        // Gán thêm category để hiển thị badge
        const updated = res.data.map((dv) => ({
          ...dv,
          category: getServiceCategory(dv.tenDv || dv.tenDV),
        }));
        setDichVu(updated);
      })
      .catch((err) => console.error("Lỗi tải dịch vụ:", err));
  };

  // Thêm dịch vụ mới
  const handleAdd = () => {
    if (!newDV.maDV || !newDV.tenDV || !newDV.donGia) {
      alert("Vui lòng nhập đầy đủ thông tin bắt buộc.");
      return;
    }

    axios
      .post(`${BASE_URL}/api/dich-vu`, {
        maDv: newDV.maDV,
        tenDv: newDV.tenDV,
        donGia: parseFloat(newDV.donGia),
        donViTinh: newDV.donViTinh,
        moTa: newDV.moTa,
        trangThai: newDV.trangThai,
      })
      .then(() => {
        fetchDichVu();
        setNewDV({
          maDV: "",
          tenDV: "",
          donGia: 0,
          donViTinh: "",
          moTa: "",
          trangThai: "Hoạt động",
        });
      })
      .catch((err) => console.error("Lỗi thêm dịch vụ:", err));
  };

  // Xóa dịch vụ
//   const handleDelete = (ma) => {
//   if (confirm("Bạn có chắc chắn muốn xóa dịch vụ này?")) {
//     axios
//       .delete(`${BASE_URL}/api/dich-vu/${ma}`) // ✅ ma chắc chắn có
//       .then(() => fetchDichVu())
//       .catch((err) => console.error("Lỗi xóa dịch vụ:", err));
//   }
  // };
  const handleDelete = (ma) => {
  // ✅ chặn mọi trường hợp ma rỗng/undefined hoặc toàn khoảng trắng
  if (!ma || String(ma).trim() === "") return;

  // ✅ nếu mã có ký tự đặc biệt (ví dụ khoảng trắng), encode để không vỡ URL
  const safeId = encodeURIComponent(String(ma).trim());

  if (confirm("Bạn có chắc chắn muốn xóa dịch vụ này?")) {
    axios
      .delete(`${BASE_URL}/api/dich-vu/${safeId}`)
      .then(() => fetchDichVu())
      .catch((err) => console.error("Lỗi xóa dịch vụ:", err));
  }
};



  // Đổi trạng thái dịch vụ
  const toggleServiceStatus = (ma) => {
  const dv = dichVu.find((d) => (d.maDV || d.maDv) === ma);
  if (!dv) return;

  const updatedDV = {
    ...dv,
    maDv: dv.maDV || dv.maDv,
    tenDv: dv.tenDV || dv.tenDv,
    trangThai: dv.trangThai === "Hoạt động" ? "Tạm dừng" : "Hoạt động",
  };

  axios
    .put(`${BASE_URL}/api/dich-vu/${dv.maDV || dv.maDv}`, updatedDV) // ✅ luôn có id
    .then(() => fetchDichVu())
    .catch((err) => console.error("Lỗi đổi trạng thái:", err));
};


  const getServiceCategory = (tenDV) => {
    const serviceName = (tenDV || "").toLowerCase();
    if (serviceName.includes("điện") || serviceName.includes("electric"))
      return "utilities";
    if (serviceName.includes("nước") || serviceName.includes("water"))
      return "utilities";
    if (serviceName.includes("internet") || serviceName.includes("wifi"))
      return "internet";
    if (serviceName.includes("vệ sinh") || serviceName.includes("clean"))
      return "cleaning";
    if (serviceName.includes("gửi xe") || serviceName.includes("park"))
      return "parking";
    return "other";
  };

  const getServiceIcon = (tenDV) => {
    const serviceName = (tenDV || "").toLowerCase();
    if (serviceName.includes("điện") || serviceName.includes("electric"))
      return <Zap className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />;
    if (serviceName.includes("nước") || serviceName.includes("water"))
      return <Droplets className="w-5 h-5 text-blue-600 dark:text-blue-400" />;
    if (serviceName.includes("internet") || serviceName.includes("wifi"))
      return "📶";
    if (serviceName.includes("vệ sinh") || serviceName.includes("clean"))
      return "🧹";
    if (serviceName.includes("gửi xe") || serviceName.includes("park"))
      return "🚗";
    return (
      <Settings className="w-5 h-5 text-purple-600 dark:text-purple-400" />
    );
  };

  const getStatusBadge = (status) => {
    return status === "Hoạt động" ? (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300">
        <div className="w-2 h-2 rounded-full bg-green-500"></div>
        Hoạt động
      </span>
    ) : (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-300">
        <div className="w-2 h-2 rounded-full bg-orange-500"></div>
        Tạm dừng
      </span>
    );
  };

  const getCategoryBadge = (category) => {
    const categoryConfig = {
      utilities: {
        bg: "bg-yellow-100 dark:bg-yellow-900/30",
        text: "text-yellow-800 dark:text-yellow-300",
        label: "Tiện ích",
      },
      internet: {
        bg: "bg-blue-100 dark:bg-blue-900/30",
        text: "text-blue-800 dark:text-blue-300",
        label: "Internet",
      },
      cleaning: {
        bg: "bg-green-100 dark:bg-green-900/30",
        text: "text-green-800 dark:text-green-300",
        label: "Vệ sinh",
      },
      parking: {
        bg: "bg-indigo-100 dark:bg-indigo-900/30",
        text: "text-indigo-800 dark:text-indigo-300",
        label: "Gửi xe",
      },
      other: {
        bg: "bg-gray-100 dark:bg-gray-900/30",
        text: "text-gray-800 dark:text-gray-300",
        label: "Khác",
      },
    };
    const config = categoryConfig[category] || categoryConfig["other"];
    return (
      <span
        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium ${config.bg} ${config.text}`}
      >
        <Star className="w-3 h-3" />
        {config.label}
      </span>
    );
  };

  const filteredDichVu = dichVu.filter((dv) => {
    const ma = dv.maDV || dv.maDv || "";
    const ten = dv.tenDV || dv.tenDv || "";
    const donvi = dv.donViTinh || "";
    const matchesSearch =
      ma.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ten.toLowerCase().includes(searchTerm.toLowerCase()) ||
      donvi.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      filterCategory === "all" || dv.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const totalServices = dichVu.length;
  const activeServices = dichVu.filter(
    (dv) => dv.trangThai === "Hoạt động"
  ).length;
  const pausedServices = dichVu.filter(
    (dv) => dv.trangThai === "Tạm dừng"
  ).length;
  const averagePrice =
    dichVu.length > 0
      ? dichVu.reduce((sum, dv) => sum + dv.donGia, 0) / dichVu.length
      : 0;

  return (
    <section className="fade-in px-6 py-10 max-w-7xl mx-auto">
      {/* Header Section */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 rounded-xl bg-gradient-to-r from-purple-500 to-pink-600">
            <Settings className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
            Quản lý Dịch vụ
          </h2>
        </div>
        <p className="text-gray-600 dark:text-gray-400 text-lg">
          Thêm mới và quản lý các dịch vụ tiện ích cho thuê trọ
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-r from-purple-500 to-pink-600 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm font-medium">
                Tổng dịch vụ
              </p>
              <p className="text-2xl font-bold">{totalServices}</p>
            </div>
            <Package className="w-8 h-8 text-purple-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm font-medium">
                Đang hoạt động
              </p>
              <p className="text-2xl font-bold">{activeServices}</p>
            </div>
            <TrendingUp className="w-8 h-8 text-green-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-100 text-sm font-medium">Tạm dừng</p>
              <p className="text-2xl font-bold">{pausedServices}</p>
            </div>
            <Settings className="w-8 h-8 text-orange-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-500 to-cyan-600 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm font-medium">Giá TB</p>
              <p className="text-2xl font-bold">
                {averagePrice.toLocaleString()}₫
              </p>
            </div>
            <Calculator className="w-8 h-8 text-blue-200" />
          </div>
        </div>
      </div>

      {/* Add Service Form */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 p-6 mb-8">
        <div className="flex items-center gap-2 mb-6">
          <Plus className="w-5 h-5 text-purple-600 dark:text-purple-400" />
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
            Thêm dịch vụ mới
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 mb-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Mã dịch vụ *
            </label>
            <div className="relative">
              <Package className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="VD: DV001"
                value={newDV.maDV}
                onChange={(e) => setNewDV({ ...newDV, maDV: e.target.value })}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Tên dịch vụ *
            </label>
            <div className="relative">
              <Settings className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="VD: Điện, Nước, Internet..."
                value={newDV.tenDV}
                onChange={(e) => setNewDV({ ...newDV, tenDV: e.target.value })}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Đơn giá *
            </label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="number"
                placeholder="0"
                value={newDV.donGia}
                onChange={(e) => setNewDV({ ...newDV, donGia: e.target.value })}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Đơn vị tính
            </label>
            <div className="relative">
              <Star className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="VD: kWh, m³, tháng..."
                value={newDV.donViTinh}
                onChange={(e) =>
                  setNewDV({ ...newDV, donViTinh: e.target.value })
                }
                className="w-full pl-10 pr-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Mô tả
            </label>
            <input
              type="text"
              placeholder="Mô tả ngắn..."
              value={newDV.moTa}
              onChange={(e) => setNewDV({ ...newDV, moTa: e.target.value })}
              className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
            />
          </div>

          <div className="flex items-end">
            <button
              onClick={handleAdd}
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold px-6 py-3 rounded-xl transition-all duration-200 transform hover:scale-105 hover:shadow-lg flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Thêm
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
              placeholder="Tìm kiếm theo mã, tên dịch vụ, đơn vị..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
            />
          </div>

          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="w-full pl-10 pr-8 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 appearance-none"
            >
              <option value="all">Tất cả loại dịch vụ</option>
              <option value="utilities">Tiện ích</option>
              <option value="internet">Internet</option>
              <option value="cleaning">Vệ sinh</option>
              <option value="parking">Gửi xe</option>
              <option value="other">Khác</option>
            </select>
          </div>
        </div>
      </div>

      {/* Services Table */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden">
        <div className="p-6 border-b border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
              Danh sách dịch vụ ({filteredDichVu.length})
            </h3>
            <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
              <TrendingUp className="w-4 h-4 text-green-500" />
              {activeServices} hoạt động |
              <Settings className="w-4 h-4 text-orange-500" />
              {pausedServices} tạm dừng
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-gray-50 dark:bg-gray-700/50">
              <tr>
                <th className="py-4 px-6 text-left text-sm font-semibold text-gray-600 dark:text-gray-300 border-b border-gray-200 dark:border-gray-600">
                  Thông tin dịch vụ
                </th>
                <th className="py-4 px-6 text-left text-sm font-semibold text-gray-600 dark:text-gray-300 border-b border-gray-200 dark:border-gray-600">
                  Đơn giá
                </th>
                <th className="py-4 px-6 text-center text-sm font-semibold text-gray-600 dark:text-gray-300 border-b border-gray-200 dark:border-gray-600">
                  Loại dịch vụ
                </th>
                <th className="py-4 px-6 text-center text-sm font-semibold text-gray-600 dark:text-gray-300 border-b border-gray-200 dark:border-gray-600">
                  Trạng thái
                </th>
                <th className="py-4 px-6 text-center text-sm font-semibold text-gray-600 dark:text-gray-300 border-b border-gray-200 dark:border-gray-600">
                  Ngày tạo
                </th>
                <th className="py-4 px-6 text-right text-sm font-semibold text-gray-600 dark:text-gray-300 border-b border-gray-200 dark:border-gray-600">
                  Thao tác
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
              {filteredDichVu.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-12">
                    <div className="flex flex-col items-center justify-center">
                      <Package className="w-12 h-12 text-gray-300 dark:text-gray-600 mb-4" />
                      <p className="text-gray-500 dark:text-gray-400 text-lg">
                        {dichVu.length === 0
                          ? "Chưa có dịch vụ nào."
                          : "Không tìm thấy dịch vụ phù hợp."}
                      </p>
                      {dichVu.length === 0 && (
                        <p className="text-gray-400 dark:text-gray-500 text-sm mt-2">
                          Thêm dịch vụ đầu tiên để bắt đầu quản lý.
                        </p>
                      )}
                    </div>
                  </td>
                </tr>
              ) : (
                filteredDichVu.map((dv) => (
                  <tr
                    key={dv.id || dv.maDV}
                    className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors duration-200"
                  >
                    <td className="px-6 py-4 border-b border-gray-100 dark:border-gray-700">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center">
                          {getServiceIcon(dv.tenDV)}
                        </div>
                        <div>
                          <div className="font-semibold text-gray-900 dark:text-white">
                            {dv.tenDV}
                          </div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">
                            #{dv.maDV} • {dv.donViTinh || "Chưa xác định"}
                          </div>
                          {dv.moTa && (
                            <div className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                              {dv.moTa}
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 border-b border-gray-100 dark:border-gray-700">
                      <div className="flex items-center gap-2">
                        <DollarSign className="w-4 h-4 text-green-500" />
                        <span className="font-bold text-lg text-green-600 dark:text-green-400">
                          {dv.donGia.toLocaleString()} ₫
                        </span>
                      </div>
                      {dv.donViTinh && (
                        <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                          per {dv.donViTinh}
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 text-center border-b border-gray-100 dark:border-gray-700">
                      {getCategoryBadge(dv.category)}
                    </td>
                    <td className="px-6 py-4 text-center border-b border-gray-100 dark:border-gray-700">
                      {getStatusBadge(dv.trangThai)}
                    </td>
                    <td className="px-6 py-4 text-center text-gray-700 dark:text-gray-300 border-b border-gray-100 dark:border-gray-700">
                      {dv.ngayTao || "-"}
                    </td>
                    <td className="px-6 py-4 text-right border-b border-gray-100 dark:border-gray-700">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() =>
                            toggleServiceStatus(dv.maDV || dv.maDv)
                          }
                          className={`inline-flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                            dv.trangThai === "Hoạt động"
                              ? "text-orange-600 hover:text-orange-700 dark:text-orange-400 dark:hover:text-orange-300 hover:bg-orange-50 dark:hover:bg-orange-900/20"
                              : "text-green-600 hover:text-green-700 dark:text-green-400 dark:hover:text-green-300 hover:bg-green-50 dark:hover:bg-green-900/20"
                          }`}
                        >
                          <Settings className="w-4 h-4" />
                          {dv.trangThai === "Hoạt động"
                            ? "Tạm dừng"
                            : "Kích hoạt"}
                        </button>
                        <button
                          onClick={() => handleDelete(dv.maDV || dv.maDv)}
                          className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all duration-200"
                        >
                          <Trash2 className="w-4 h-4" />
                          Xoá
                        </button>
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

export default DichVu;
