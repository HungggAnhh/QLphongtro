import React, { useContext, useEffect, useState } from "react";
import BASE_URL from "../../config";
import {
  Calculator,
  FileText,
  Zap,
  Droplets,
  CreditCard,
  Trash2,
  Search,
  Filter,
  Calendar,
} from "lucide-react";
import axios from "axios";

// Mock AppContext for demo
const AppContext = React.createContext();
//const mockPhongTro = [];

const HoaDonDienNuoc = () => {
  //const phongTro = mockPhongTro;

  const [hoaDon, setHoaDon] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterRoom, setFilterRoom] = useState("all");
  const [filterMonth, setFilterMonth] = useState("all");
  const [phongTro, setPhongTro] = useState([]);

  useEffect(() => {
    fetchHoaDon();
    fetchPhongTro(); // ✅ gọi thêm
  }, []);
  const [newHD, setNewHD] = useState({
    maPhong: "",
    thang: "",
    dienCu: 0,
    dienMoi: 0,
    nuocCu: 0,
    nuocMoi: 0,
  });

  const fetchPhongTro = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/api/phong-tro`);
      // ✅ Add safety check to ensure we set an array
      if (Array.isArray(res.data)) {
        setPhongTro(res.data);
      } else if (res.data && Array.isArray(res.data.data)) {
        setPhongTro(res.data.data);
      } else {
        setPhongTro([]); // fallback to empty array
      }
    } catch (err) {
      console.error("Lỗi khi load phòng trọ:", err);
      setPhongTro([]); // ✅ Set empty array on error
    }
  };

const fetchHoaDon = async () => {
  try {
    const res = await axios.get(`${BASE_URL}/api/hoa-don`);
    console.log("API hóa đơn trả về:", res.data);

    if (Array.isArray(res.data)) {
      setHoaDon(res.data);
    } else if (res.data && Array.isArray(res.data.data)) {
      setHoaDon(res.data.data);
    } else {
      setHoaDon([]); // fallback an toàn
    }
  } catch (err) {
    console.error("Lỗi khi load hóa đơn:", err);
    setHoaDon([]);
  }
};

  // ✅ Thêm hóa đơn
  const handleAdd = async () => {
    if (!newHD.maPhong || !newHD.thang) {
      alert("Vui lòng nhập đủ thông tin bắt buộc.");
      return;
    }
    if (newHD.dienMoi < newHD.dienCu || newHD.nuocMoi < newHD.nuocCu) {
      alert("Chỉ số mới phải lớn hơn chỉ số cũ.");
      return;
    }

    try {
      const res = await axios.post(`${BASE_URL}/api/hoa-don`, newHD);
      setHoaDon([...hoaDon, res.data]); // thêm vào state
      setNewHD({
        maPhong: "",
        thang: "",
        dienCu: 0,
        dienMoi: 0,
        nuocCu: 0,
        nuocMoi: 0,
      });
    } catch (err) {
      console.error("Lỗi khi thêm hóa đơn:", err);
      alert("Không thể thêm hóa đơn!");
    }
  };

  // ✅ Xóa hóa đơn
  const deleteHoaDon = async (id) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa hóa đơn này?")) {
      try {
        await axios.delete(`${BASE_URL}/api/hoa-don/${id}`);
        setHoaDon(hoaDon.filter((hd) => hd.maPhong !== id || hd.thang !== id));
      } catch (err) {
        console.error("Lỗi khi xóa hóa đơn:", err);
        alert("Không thể xóa hóa đơn!");
      }
    }
  };

  const getUniqueMonths = () => {
    const months = [...new Set(hoaDon.map((hd) => hd.thang))];
    return months.sort().reverse();
  };

  const filteredHoaDon = hoaDon.filter((hd) => {
    const matchesSearch = hd.maPhong
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesRoom = filterRoom === "all" || hd.maPhong === filterRoom;
    const matchesMonth = filterMonth === "all" || hd.thang === filterMonth;
    return matchesSearch && matchesRoom && matchesMonth;
  });

  const totalAmount = filteredHoaDon.reduce((sum, hd) => sum + (hd.tongTien ?? 0), 0);
  const totalElectric = filteredHoaDon.reduce(
    (sum, hd) => sum + (hd.dienTieuThu ?? 0),
    0
  );
  const totalWater = filteredHoaDon.reduce(
    (sum, hd) => sum + (hd.nuocTieuThu ?? 0),
    0
  );

  return (
    <section className="fade-in px-6 py-10 max-w-7xl mx-auto">
      {/* Header Section */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-600">
            <FileText className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
            Hóa đơn Điện - Nước
          </h2>
        </div>
        <p className="text-gray-600 dark:text-gray-400 text-lg">
          Quản lý và tính toán hóa đơn tiền điện, nước cho các phòng trọ
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm font-medium">Tổng hóa đơn</p>
              <p className="text-2xl font-bold">{filteredHoaDon.length}</p>
            </div>
            <FileText className="w-8 h-8 text-blue-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-yellow-500 to-orange-500 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-yellow-100 text-sm font-medium">
                Tổng điện (kWh)
              </p>
              <p className="text-2xl font-bold">
                {totalElectric.toLocaleString()}
              </p>
            </div>
            <Zap className="w-8 h-8 text-yellow-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-cyan-100 text-sm font-medium">
                Tổng nước (m³)
              </p>
              <p className="text-2xl font-bold">
                {totalWater.toLocaleString()}
              </p>
            </div>
            <Droplets className="w-8 h-8 text-cyan-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-emerald-100 text-sm font-medium">Tổng tiền</p>
              <p className="text-2xl font-bold">
                {totalAmount.toLocaleString()} đ
              </p>
            </div>
            <CreditCard className="w-8 h-8 text-emerald-200" />
          </div>
        </div>
      </div>

      {/* Add Bill Form */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 p-6 mb-8">
        <div className="flex items-center gap-2 mb-6">
          <Calculator className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
            Tạo hóa đơn mới
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Phòng *
            </label>
            <select
              value={newHD.maPhong}
              onChange={(e) => setNewHD({ ...newHD, maPhong: e.target.value })}
              className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 appearance-none"
            >
              <option value="">Chọn phòng</option>
              {/* ✅ Add safety check before mapping */}
              {Array.isArray(phongTro) && phongTro.map((p) => (
                <option key={p.maPt} value={p.maPt}>
                  {p.tenPhong} ({p.maPt})
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Tháng *
            </label>
            <input
              type="month"
              value={newHD.thang}
              onChange={(e) => setNewHD({ ...newHD, thang: e.target.value })}
              className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Điện cũ (kWh)
            </label>
            <div className="relative">
              <Zap className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="number"
                placeholder="Chỉ số điện cũ"
                value={newHD.dienCu}
                onChange={(e) =>
                  setNewHD({ ...newHD, dienCu: +e.target.value })
                }
                className="w-full pl-10 pr-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Điện mới (kWh)
            </label>
            <div className="relative">
              <Zap className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="number"
                placeholder="Chỉ số điện mới"
                value={newHD.dienMoi}
                onChange={(e) =>
                  setNewHD({ ...newHD, dienMoi: +e.target.value })
                }
                className="w-full pl-10 pr-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Nước cũ (m³)
            </label>
            <div className="relative">
              <Droplets className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="number"
                placeholder="Chỉ số nước cũ"
                value={newHD.nuocCu}
                onChange={(e) =>
                  setNewHD({ ...newHD, nuocCu: +e.target.value })
                }
                className="w-full pl-10 pr-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Nước mới (m³)
            </label>
            <div className="relative">
              <Droplets className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="number"
                placeholder="Chỉ số nước mới"
                value={newHD.nuocMoi}
                onChange={(e) =>
                  setNewHD({ ...newHD, nuocMoi: +e.target.value })
                }
                className="w-full pl-10 pr-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              />
            </div>
          </div>
        </div>

        {/* Preview calculation */}
        {newHD.maPhong &&
          newHD.thang &&
          newHD.dienMoi >= newHD.dienCu &&
          newHD.nuocMoi >= newHD.nuocCu && (
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-xl p-4 mb-6 border border-blue-200 dark:border-blue-700">
              <h4 className="text-sm font-semibold text-blue-800 dark:text-blue-300 mb-3">
                Xem trước tính toán:
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-yellow-500" />
                  <span className="text-gray-600 dark:text-gray-400">
                    Điện tiêu thụ:
                  </span>
                  <span className="font-semibold text-gray-900 dark:text-white">
                    {(newHD.dienMoi - newHD.dienCu).toLocaleString()} kWh
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Droplets className="w-4 h-4 text-blue-500" />
                  <span className="text-gray-600 dark:text-gray-400">
                    Nước tiêu thụ:
                  </span>
                  <span className="font-semibold text-gray-900 dark:text-white">
                    {(newHD.nuocMoi - newHD.nuocCu).toLocaleString()} m³
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-green-500" />
                  <span className="text-gray-600 dark:text-gray-400">
                    Tổng tiền:
                  </span>
                  <span className="font-bold text-green-600 dark:text-green-400">
                    {(
                      (newHD.dienMoi - newHD.dienCu) * 3500 +
                      (newHD.nuocMoi - newHD.nuocCu) * 18000
                    ).toLocaleString()}{" "}
                    đ
                  </span>
                </div>
              </div>
            </div>
          )}

        <div className="flex justify-end">
          <button
            onClick={handleAdd}
            className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold px-6 py-3 rounded-xl transition-all duration-200 transform hover:scale-105 hover:shadow-lg flex items-center gap-2"
          >
            <Calculator className="w-4 h-4" />
            Tính hóa đơn
          </button>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Tìm kiếm theo mã phòng..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
            />
          </div>

          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <select
              value={filterRoom}
              onChange={(e) => setFilterRoom(e.target.value)}
              className="w-full pl-10 pr-8 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 appearance-none"
            >
              <option value="all">Tất cả phòng</option>
              {/* ✅ Add safety check before mapping */}
              {Array.isArray(phongTro) && phongTro.map((p) => (
                <option key={p.maPt} value={p.maPt}>
                  {p.tenPhong} ( {p.maPt})
                </option>
              ))}
            </select>
          </div>

          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <select
              value={filterMonth}
              onChange={(e) => setFilterMonth(e.target.value)}
              className="w-full pl-10 pr-8 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 appearance-none"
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

      {/* Bills Table */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden">
        <div className="p-6 border-b border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
              Danh sách hóa đơn ({filteredHoaDon.length})
            </h3>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Giá điện: 3,500đ/kWh | Giá nước: 18,000đ/m³
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-gray-50 dark:bg-gray-700/50">
              <tr>
                <th className="py-4 px-6 text-left text-sm font-semibold text-gray-600 dark:text-gray-300 border-b border-gray-200 dark:border-gray-600">
                  Phòng & Tháng
                </th>
                <th className="py-4 px-6 text-center text-sm font-semibold text-gray-600 dark:text-gray-300 border-b border-gray-200 dark:border-gray-600">
                  Điện tiêu thụ
                </th>
                <th className="py-4 px-6 text-center text-sm font-semibold text-gray-600 dark:text-gray-300 border-b border-gray-200 dark:border-gray-600">
                  Nước tiêu thụ
                </th>
                <th className="py-4 px-6 text-center text-sm font-semibold text-gray-600 dark:text-gray-300 border-b border-gray-200 dark:border-gray-600">
                  Chi tiết chỉ số
                </th>
                <th className="py-4 px-6 text-right text-sm font-semibold text-gray-600 dark:text-gray-300 border-b border-gray-200 dark:border-gray-600">
                  Tổng tiền
                </th>
                <th className="py-4 px-6 text-right text-sm font-semibold text-gray-600 dark:text-gray-300 border-b border-gray-200 dark:border-gray-600">
                  Thao tác
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
              {filteredHoaDon.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-12">
                    <div className="flex flex-col items-center justify-center">
                      <FileText className="w-12 h-12 text-gray-300 dark:text-gray-600 mb-4" />
                      <p className="text-gray-500 dark:text-gray-400 text-lg">
                        {hoaDon.length === 0
                          ? "Chưa có hóa đơn nào."
                          : "Không tìm thấy hóa đơn phù hợp."}
                      </p>
                      {hoaDon.length === 0 && (
                        <p className="text-gray-400 dark:text-gray-500 text-sm mt-2">
                          Tạo hóa đơn đầu tiên để bắt đầu quản lý.
                        </p>
                      )}
                    </div>
                  </td>
                </tr>
              ) : (
                filteredHoaDon.map((hd) => (
                  <tr
                    key={hd.id}
                    className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors duration-200"
                  >
                    <td className="px-6 py-4 border-b border-gray-100 dark:border-gray-700">
                      <div>
                        <div className="font-semibold text-gray-900 dark:text-white text-lg">
                          {hd.maPhong}
                        </div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          {new Date(hd.thang + "-01").toLocaleDateString(
                            "vi-VI",
                            { month: "long", year: "numeric" }
                          )}
                        </div>
                        <div className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                          Tạo: {hd.ngayTao}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center border-b border-gray-100 dark:border-gray-700">
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-8 h-8 bg-yellow-100 dark:bg-yellow-900/30 rounded-full flex items-center justify-center">
                          <Zap className="w-4 h-4 text-yellow-600 dark:text-yellow-400" />
                        </div>
                        <div>
                          <div className="font-semibold text-gray-900 dark:text-white">
                            {(hd.dienTieuThu ?? 0).toLocaleString()} kWh
                          </div>  
                          <div className="text-xs text-gray-500 dark:text-gray-400">
                            {((hd.dienTieuThu ?? 0) * 3500).toLocaleString()}đ
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center border-b border-gray-100 dark:border-gray-700">
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                          <Droplets className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                        </div>
                        <div>
                          <div className="font-semibold text-gray-900 dark:text-white">
                            {(hd.nuocTieuThu ?? 0).toLocaleString()} m³
                          </div>
                         <div className="text-xs text-gray-500 dark:text-gray-400">
                            {((hd.nuocTieuThu ?? 0) * 18000).toLocaleString()}đ
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center border-b border-gray-100 dark:border-gray-700">
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        <div>
                          Điện: {hd.dienCu} → {hd.dienMoi}
                        </div>
                        <div>
                          Nước: {hd.nuocCu} → {hd.nuocMoi}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right border-b border-gray-100 dark:border-gray-700">
                      <div className="font-bold text-lg text-emerald-600 dark:text-emerald-400">
                        {(hd.tongTien ?? 0).toLocaleString()} đ
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right border-b border-gray-100 dark:border-gray-700">
                      <button
                        onClick={() => deleteHoaDon(hd.id)}
                        className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all duration-200"
                      >
                        <Trash2 className="w-4 h-4" />
                        Xoá
                      </button>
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

export default HoaDonDienNuoc;
