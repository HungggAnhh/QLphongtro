import React, { useState, useEffect } from "react";
import BASE_URL from "../../config";
import { useApp } from "../../context/AppContext.jsx";
import {
  Home,
  Users,
  Building2,
  Plus,
  Trash2,
  Search,
  Filter,
  TrendingUp,
  Clock,
  CheckCircle,
  Settings,
} from "lucide-react";
import axios from "axios";

function PhongTro ()  {
  // const { phongTro, setPhongTro } = useApp();
  const [phongTro, setPhongTro] = useState([]);
  const [newPhong, setNewPhong] = useState({ maPt: "", maKhu: "", slToiDa: 1 });
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  

  // useEffect(() => {
  //   axios
  //     .get(`${BASE_URL}/api/phong-tro`)
  //     .then((res) => setPhongTro(res.data))
  //     .catch((err) => console.error("Lỗi tải danh sách phòng:", err));
  // }, []);
useEffect(() => {
  axios
    .get(`${BASE_URL}/api/phong-tro`)
    .then((res) => {
      console.log("API /phong-tro:", res.data);

      let data = [];
      if (Array.isArray(res.data)) {
        data = res.data;
      } else if (res.data.content && Array.isArray(res.data.content)) {
        data = res.data.content;
      } else {
        console.warn("API trả về không đúng định dạng, fallback []");
        data = [];
      }

      setPhongTro(Array.isArray(data) ? data : []);
    })
    .catch((err) => console.error("Lỗi tải danh sách phòng:", err));
}, []);

  /**const handleAddPhong = () => {
    // Validate inputs
    if (!newPhong.maPt || !newPhong.maPhong.trim()) {
      alert('Vui lòng nhập mã phòng.');
      return;
    }
    
    if (!newPhong.maKhu || !newPhong.maKhu.trim()) {
      alert('Vui lòng nhập tên khu.');
      return;
    }
    
    if (newPhong.sucChua < 1 || newPhong.sucChua > 10) {
      alert('Sức chứa phải từ 1 đến 10 người.');
      return;
    }
    
    // Check for duplicate room code
    if (phongTro.some(p => p.maPhong.toLowerCase() === newPhong.maPhong.trim().toLowerCase())) {
      alert('Mã phòng đã tồn tại. Vui lòng chọn mã khác.');
      return;
    }

    const newItem = {
      ...newPhong,
      maPhong: newPhong.maPhong.trim(),
      tenKhu: newPhong.tenKhu.trim(),
      soNguoi: 0,
      trangThai: 'Trống'
    };

    setPhongTro([...phongTro, newItem]);
    setNewPhong({ maPhong: '', tenKhu: '', sucChua: 1 });
  }; */

  // const handleAddPhong = () => {
  //   if (
  //     !newPhong.maPt ||
  //     !newPhong.maKhu ||
  //     newPhong.slToiDa < 1 ||
  //     newPhong.slToiDa > 10
  //   ) {
  //     alert("Vui lòng nhập đầy đủ và hợp lệ thông tin phòng.");
  //     return;
  //   }

  //   const phongDto = {
  //     maPt: newPhong.maPt.trim(),
  //     maKhu: newPhong.maKhu.trim(),
  //     tenPhong: newPhong.maPt.trim(),
  //     slToiDa: newPhong.slToiDa,
  //     trangThai: true,
  //     trangThaiThue: false,
  //     soLuongHienTai: 0,
  //   };

  //   axios
  //     .post(`${BASE_URL}/api/phong-tro`, phongDto)
  //     .then(() => {
  //       // Sau khi thêm thành công → tải lại danh sách
  //       return axios.get(`${BASE_URL}/api/phong-tro`);
  //     })
  //     .then((res) => {
  //       setPhongTro(res.data);
  //       setNewPhong({ maPt: "", maKhu: "", slToiDa: 1 });
  //     })
  //     .catch((err) => {
  //       console.error("Lỗi thêm phòng:", err);
  //       alert("Thêm phòng thất bại");
  //     });
  // };
const handleAddPhong = () => {
  if (
    !newPhong.maPt ||
    !newPhong.maKhu ||
    newPhong.slToiDa < 1 ||
    newPhong.slToiDa > 10
  ) {
    alert("Vui lòng nhập đầy đủ và hợp lệ thông tin phòng.");
    return;
  }

  const phongDto = {
    maPt: newPhong.maPt.trim(),
    maKhu: newPhong.maKhu.trim(),
    tenPhong: newPhong.maPt.trim(),
    slToiDa: newPhong.slToiDa,
    trangThai: true,
    trangThaiThue: false,
    soLuongHienTai: 0,
  };

  axios
    .post(`${BASE_URL}/api/phong-tro`, phongDto)
    .then(() => axios.get(`${BASE_URL}/api/phong-tro`))
    .then((res) => {
      console.log("API /phong-tro sau khi thêm:", res.data);

      let data = [];
      if (Array.isArray(res.data)) {
        data = res.data;
      } else if (res.data.content && Array.isArray(res.data.content)) {
        data = res.data.content;
      } else {
        console.warn("API không đúng định dạng, fallback []");
        data = [];
      }

      setPhongTro(data);
      setNewPhong({ maPt: "", maKhu: "", slToiDa: 1 });
    })
    .catch((err) => {
      console.error("Lỗi thêm phòng:", err);
      alert("Thêm phòng thất bại");
    });
};

  const deletePhong = (maPt) => {
  if (confirm(`Xoá phòng ${maPt}?`)) {
    axios
      .delete(`${BASE_URL}/api/phong-tro/${maPt}`)
      .then(() => {
        setPhongTro(phongTro.filter((p) => p.maPt !== maPt));
      })
      .catch((err) => {
        console.error("Lỗi xóa phòng:", err);
        alert("Xóa phòng thất bại");
      });
  }
};

  const getStatusBadge = (status) => {
    const statusConfig = {
      Trống: {
        bg: "bg-green-100 dark:bg-green-900/30",
        text: "text-green-800 dark:text-green-300",
        dot: "bg-green-500",
      },
      "Đang thuê": {
        bg: "bg-blue-100 dark:bg-blue-900/30",
        text: "text-blue-800 dark:text-blue-300",
        dot: "bg-blue-500",
      },
      "Bảo trì": {
        bg: "bg-yellow-100 dark:bg-yellow-900/30",
        text: "text-yellow-800 dark:text-yellow-300",
        dot: "bg-yellow-500",
      },
    };
    const config = statusConfig[status] || statusConfig["Trống"];

    return (
      <span
        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium ${config.bg} ${config.text}`}
      >
        <div className={`w-2 h-2 rounded-full ${config.dot}`}></div>
        {status}
      </span>
    );
  };

const filteredPhongs = Array.isArray(phongTro)
  ? phongTro.filter((phong) => {
      const matchesSearch =
        (phong.maPt || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
        (phong.maKhu || "").toLowerCase().includes(searchTerm.toLowerCase());

      const matchesFilter =
        filterStatus === "all" ||
        (filterStatus === "Trống" && phong.trangThaiThue === false) ||
        (filterStatus === "Đang thuê" && phong.trangThaiThue === true) ||
        (filterStatus === "Bảo trì" && phong.trangThai === "Bảo trì");

      return matchesSearch && matchesFilter;
    })
  : [];


  // Statistics
  const totalRooms = phongTro.length;
  const emptyRooms = phongTro.filter((p) => p.trangThai === "Trống").length;
  const occupiedRooms = phongTro.filter(
    (p) => p.trangThai === "Đang thuê"
  ).length;
  const maintenanceRooms = phongTro.filter(
    (p) => p.trangThai === "Bảo trì"
  ).length;
  const totalCapacity = phongTro.reduce((sum, p) => sum + p.slToiDa, 0);
  const totalOccupants = phongTro.reduce((sum, p) => sum + p.soNguoi, 0);
  const occupancyRate =
    totalCapacity > 0 ? Math.round((totalOccupants / totalCapacity) * 100) : 0;

  return (
    <section className="fade-in px-6 py-10 max-w-7xl mx-auto">
      {/* Header Section */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600">
            <Building2 className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
            Quản lý Phòng trọ
          </h2>
        </div>
        <p className="text-gray-600 dark:text-gray-400 text-lg">
          Thêm mới và quản lý thông tin các phòng trọ trong hệ thống
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm font-medium">Tổng phòng</p>
              <p className="text-2xl font-bold">{totalRooms}</p>
            </div>
            <Building2 className="w-8 h-8 text-blue-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm font-medium">Phòng trống</p>
              <p className="text-2xl font-bold">{emptyRooms}</p>
            </div>
            <CheckCircle className="w-8 h-8 text-green-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-500 to-violet-600 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm font-medium">Đang thuê</p>
              <p className="text-2xl font-bold">{occupiedRooms}</p>
            </div>
            <TrendingUp className="w-8 h-8 text-purple-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-500 to-red-600 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-100 text-sm font-medium">
                Tỷ lệ lấp đầy
              </p>
              <p className="text-2xl font-bold">{occupancyRate}%</p>
            </div>
            <Users className="w-8 h-8 text-orange-200" />
          </div>
        </div>
      </div>

      {/* Add Room Form */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 p-6 mb-8">
        <div className="flex items-center gap-2 mb-6">
          <Plus className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
            Thêm phòng mới
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Mã phòng *
            </label>
            <div className="relative">
              <Home className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="VD: P101"
                value={newPhong.maPt}
                onChange={(e) =>
                  setNewPhong({ ...newPhong, maPt: e.target.value })
                }
                className="w-full pl-10 pr-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Tên khu *
            </label>
            <div className="relative">
              <Building2 className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="VD: Khu A"
                value={newPhong.maKhu}
                onChange={(e) =>
                  setNewPhong({ ...newPhong, maKhu: e.target.value })
                }
                className="w-full pl-10 pr-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Sức chứa
            </label>
            <div className="relative">
              <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="number"
                min={1}
                placeholder="Số người"
                value={newPhong.slToiDa}
                onChange={(e) =>
                  setNewPhong({
                    ...newPhong,
                    slToiDa: parseInt(e.target.value),
                  })
                }
                className="w-full pl-10 pr-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              />
            </div>
          </div>

          <div className="flex items-end">
            <button
              onClick={handleAddPhong}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold px-6 py-3 rounded-xl transition-all duration-200 transform hover:scale-105 hover:shadow-lg flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Thêm phòng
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
              placeholder="Tìm kiếm theo mã phòng hoặc tên khu..."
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
              <option value="Trống">Phòng trống</option>
              <option value="Đang thuê">Đang thuê</option>
              <option value="Bảo trì">Bảo trì</option>
            </select>
          </div>
        </div>
      </div>

      {/* Rooms Table */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden">
        <div className="p-6 border-b border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
              Danh sách phòng ({filteredPhongs.length})
            </h3>
            <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
              <CheckCircle className="w-4 h-4 text-green-500" />
              {phongTro.filter((p) => p.trangThai === "Trống").length} trống |
              <TrendingUp className="w-4 h-4 text-blue-500" />
              {phongTro.filter((p) => p.trangThai === "Đang thuê").length} đang
              thuê |
              <Settings className="w-4 h-4 text-yellow-500" />
              {maintenanceRooms} bảo trì
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-gray-50 dark:bg-gray-700/50">
              <tr>
                <th className="py-4 px-6 text-left text-sm font-semibold text-gray-600 dark:text-gray-300 border-b border-gray-200 dark:border-gray-600">
                  Thông tin phòng
                </th>
                <th className="py-4 px-6 text-left text-sm font-semibold text-gray-600 dark:text-gray-300 border-b border-gray-200 dark:border-gray-600">
                  Tên khu
                </th>
                <th className="py-4 px-6 text-center text-sm font-semibold text-gray-600 dark:text-gray-300 border-b border-gray-200 dark:border-gray-600">
                  Sức chứa
                </th>
                <th className="py-4 px-6 text-center text-sm font-semibold text-gray-600 dark:text-gray-300 border-b border-gray-200 dark:border-gray-600">
                  Số người hiện tại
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
              {filteredPhongs.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-12">
                    <div className="flex flex-col items-center justify-center">
                      <Building2 className="w-12 h-12 text-gray-300 dark:text-gray-600 mb-4" />
                      <p className="text-gray-500 dark:text-gray-400 text-lg">
                        {phongTro.length === 0
                          ? "Chưa có phòng nào."
                          : "Không tìm thấy phòng phù hợp."}
                      </p>
                      {phongTro.length === 0 && (
                        <p className="text-gray-400 dark:text-gray-500 text-sm mt-2">
                          Thêm phòng đầu tiên để bắt đầu quản lý.
                        </p>
                      )}
                    </div>
                  </td>
                </tr>
              ) : (
                filteredPhongs.map((phong, index) => (
                  <tr
                    key={phong.maPt}
                    className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors duration-200"
                  >
                    <td className="px-6 py-4 border-b border-gray-100 dark:border-gray-700">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                          <Home className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                        </div>
                        <div>
                          <div className="font-semibold text-gray-900 dark:text-white">
                            {phong.maPt}
                          </div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">
                            Phòng trọ
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 border-b border-gray-100 dark:border-gray-700">
                      <div className="flex items-center gap-2">
                        <Building2 className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-700 dark:text-gray-300">
                          {phong.maKhu}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center border-b border-gray-100 dark:border-gray-700">
                      <div className="flex items-center justify-center gap-1">
                        <Users className="w-4 h-4 text-gray-400" />
                        <span className="font-medium text-gray-700 dark:text-gray-300">
                          {phong.slToiDa}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center border-b border-gray-100 dark:border-gray-700">
                      <div className="inline-flex items-center gap-1 px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-lg">
                        <span className="font-bold text-lg text-gray-900 dark:text-white">
                          {phong.soNguoi}
                        </span>
                        <span className="text-gray-400 text-sm">
                          /{phong.slToiDa}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center border-b border-gray-100 dark:border-gray-700">
                      {getStatusBadge(phong.trangThai)}
                    </td>
                    <td className="px-6 py-4 text-right border-b border-gray-100 dark:border-gray-700">
                      <button
                        onClick={() => deletePhong(phong.maPt)}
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

export default PhongTro;
