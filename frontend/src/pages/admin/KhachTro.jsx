import React, { useContext, useState, useEffect } from "react";
import {
  Users,
  UserPlus,
  Search,
  Filter,
  Home,
  Phone,
  CreditCard,
  Trash2,
  User,
  User2,
} from "lucide-react";
import { AppContext } from "../../context/AppContext";
import axios from "axios";

const KhachTro = () => {
  const { khachTro, setKhachTro, phongTro, setPhongTro } =
    useContext(AppContext);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterRoom, setFilterRoom] = useState("all");
  const [filterGender, setFilterGender] = useState("all");

  const [newKhach, setNewKhach] = useState({
    maKhach: "",
    hoTen: "",
    cccd: "",
    soDienThoai: "",
    gioiTinh: "Nam",
    maPhong: "",
  });
  useEffect(() => {
    axios
      .get("http://localhost:8080/api/phong-tro")
      .then((res) => setPhongTro(res.data))
      .catch((err) => console.error("Lỗi tải danh sách phòng trọ:", err));
  }, []);

  useEffect(() => {
    axios
      .get("http://localhost:8080/api/khach-tro")
      .then((res) => {
        const mapped = res.data.map((khach) => ({
          maKhach: khach.maKt,
          hoTen: khach.hoTen,
          cccd: khach.cccd,
          soDienThoai: khach.sdt,
          gioiTinh: khach.gioiTinh,
          maPhong: khach.maPt,
        }));
        setKhachTro(mapped);
      })
      .catch((err) => console.error("Lỗi tải danh sách khách trọ:", err));
  }, []);

  /**
   * const handleAddKhach = () => {
    if (!newKhach.maKhach || !newKhach.hoTen || !newKhach.maPhong) {
      alert('Vui lòng nhập đầy đủ thông tin bắt buộc.');
      return;
    }

    const phong = phongTro.find(p => p.maPhong === newKhach.maPhong);
    if (!phong) {
      alert('Mã phòng không tồn tại.');
      return;
    }
    if (phong.soNguoi >= phong.sucChua) {
      alert('Phòng đã đầy người.');
      return;
    }

    const newItem = { ...newKhach };
    setKhachTro([...khachTro, newItem]);

    // cập nhật số người trong phòng
    const updatedPhongTro = phongTro.map(p =>
      p.maPhong === newKhach.maPhong
        ? { ...p, soNguoi: p.soNguoi + 1, trangThai: 'Đang thuê' }
        : p
    );
    setPhongTro(updatedPhongTro);

    setNewKhach({
      maKhach: '',
      hoTen: '',
      cccd: '',
      soDienThoai: '',
      gioiTinh: 'Nam',
      maPhong: ''
    });
  };
   */
  const handleAddKhach = async () => {
    if (!newKhach.maKhach || !newKhach.hoTen || !newKhach.maPhong) {
      alert("Vui lòng nhập đầy đủ thông tin bắt buộc.");
      return;
    }

    const phong = phongTro.find((p) => p.maPhong === newKhach.maPhong);
    if (!phong) {
      alert("Mã phòng không tồn tại.");
      return;
    }

    if (phong.soNguoi >= phong.sucChua) {
      alert("Phòng đã đầy người.");
      return;
    }

    try {
      const dto = {
        maKt: newKhach.maKhach,
        hoTen: newKhach.hoTen,
        cccd: newKhach.cccd,
        sdt: newKhach.soDienThoai,
        gioiTinh: newKhach.gioiTinh,
        maPt: newKhach.maPhong,
      };

      const response = await axios.post(
        "http://localhost:8080/api/khach-tro",
        dto
      );

      const newItem = {
        maKhach: response.data.maKt,
        hoTen: response.data.hoTen,
        cccd: response.data.cccd,
        soDienThoai: response.data.sdt,
        gioiTinh: response.data.gioiTinh,
        maPhong: response.data.maPt,
      };

      setKhachTro([...khachTro, newItem]);

      // Cập nhật số người trong phòng
      const updatedPhongTro = phongTro.map((p) =>
        p.maPhong === newKhach.maPhong
          ? { ...p, soNguoi: p.soNguoi + 1, trangThai: "Đang thuê" }
          : p
      );
      setPhongTro(updatedPhongTro);

      setNewKhach({
        maKhach: "",
        hoTen: "",
        cccd: "",
        soDienThoai: "",
        gioiTinh: "Nam",
        maPhong: "",
      });

      alert("Thêm khách trọ thành công!");
    } catch (error) {
      console.error("Lỗi khi thêm khách trọ:", error);
      alert("Không thể thêm khách trọ. Vui lòng thử lại.");
    }
  };

  /**const deleteKhach = (maKhach) => {
    const khach = khachTro.find(k => k.maKhach === maKhach);
    if (!khach) return;

    if (confirm(`Xoá khách ${khach.hoTen}?`)) {
      setKhachTro(khachTro.filter(k => k.maKhach !== maKhach));

      const updatedPhongTro = phongTro.map(p =>
        p.maPhong === khach.maPhong
          ? {
              ...p,
              soNguoi: p.soNguoi > 0 ? p.soNguoi - 1 : 0,
              trangThai: (p.soNguoi - 1) <= 0 ? 'Trống' : p.trangThai
            }
          : p
      );
      setPhongTro(updatedPhongTro);
    }
  }; */

  const deleteKhach = async (maKhach) => {
    const khach = khachTro.find((k) => k.maKhach === maKhach);
    if (!khach) return;

    if (confirm(`Xoá khách ${khach.hoTen}?`)) {
      try {
        await axios.delete(`http://localhost:8080/api/khach-tro/${maKhach}`);

        setKhachTro(khachTro.filter((k) => k.maKhach !== maKhach));

        const updatedPhongTro = phongTro.map((p) =>
          p.maPhong === khach.maPhong
            ? {
                ...p,
                soNguoi: p.soNguoi > 0 ? p.soNguoi - 1 : 0,
                trangThai: p.soNguoi - 1 <= 0 ? "Trống" : p.trangThai,
              }
            : p
        );
        setPhongTro(updatedPhongTro);
      } catch (err) {
        console.error("Lỗi xoá khách:", err);
        alert("Xoá thất bại.");
      }
    }
  };

  const getGenderBadge = (gender) => {
    return gender === "Nam" ? (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300">
        <div className="w-2 h-2 rounded-full bg-blue-500"></div>
        Nam
      </span>
    ) : (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium bg-pink-100 dark:bg-pink-900/30 text-pink-800 dark:text-pink-300">
        <div className="w-2 h-2 rounded-full bg-pink-500"></div>
        Nữ
      </span>
    );
  };

  const getAvailableRooms = () => {
    return phongTro.filter((p) => p.soNguoi < p.sucChua);
  };

  const filteredKhach = khachTro.filter((khach) => {
    const matchesSearch =
      khach.hoTen.toLowerCase().includes(searchTerm.toLowerCase()) ||
      khach.maKhach.toLowerCase().includes(searchTerm.toLowerCase()) ||
      khach.cccd.includes(searchTerm) ||
      khach.soDienThoai.includes(searchTerm);
    const matchesRoom = filterRoom === "all" || khach.maPhong === filterRoom;
    const matchesGender =
      filterGender === "all" || khach.gioiTinh === filterGender;
    return matchesSearch && matchesRoom && matchesGender;
  });

  // Statistics
  const totalKhach = khachTro.length;
  const maleCount = khachTro.filter((k) => k.gioiTinh === "Nam").length;
  const femaleCount = khachTro.filter((k) => k.gioiTinh === "Nữ").length;
  const occupiedRooms = [...new Set(khachTro.map((k) => k.maPhong))].length;

  return (
    <section className="fade-in px-6 py-10 max-w-7xl mx-auto">
      {/* Header Section */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600">
            <Users className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
            Quản lý Khách trọ
          </h2>
        </div>
        <p className="text-gray-600 dark:text-gray-400 text-lg">
          Thêm mới và quản lý thông tin khách thuê trọ trong hệ thống
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-emerald-100 text-sm font-medium">
                Tổng khách trọ
              </p>
              <p className="text-2xl font-bold">{totalKhach}</p>
            </div>
            <Users className="w-8 h-8 text-emerald-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm font-medium">Khách nam</p>
              <p className="text-2xl font-bold">{maleCount}</p>
            </div>
            <User2 className="w-8 h-8 text-blue-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-pink-500 to-rose-600 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-pink-100 text-sm font-medium">Khách nữ</p>
              <p className="text-2xl font-bold">{femaleCount}</p>
            </div>
            <User className="w-8 h-8 text-pink-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-500 to-violet-600 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm font-medium">
                Phòng có người
              </p>
              <p className="text-2xl font-bold">{occupiedRooms}</p>
            </div>
            <Home className="w-8 h-8 text-purple-200" />
          </div>
        </div>
      </div>

      {/* Add Tenant Form */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 p-6 mb-8">
        <div className="flex items-center gap-2 mb-6">
          <UserPlus className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
            Thêm khách trọ mới
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 mb-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Mã khách *
            </label>
            <div className="relative">
              <CreditCard className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="VD: KH001"
                value={newKhach.maKhach}
                onChange={(e) =>
                  setNewKhach({ ...newKhach, maKhach: e.target.value })
                }
                className="w-full pl-10 pr-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Họ và tên *
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Nhập họ tên đầy đủ"
                value={newKhach.hoTen}
                onChange={(e) =>
                  setNewKhach({ ...newKhach, hoTen: e.target.value })
                }
                className="w-full pl-10 pr-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              CCCD/CMND
            </label>
            <div className="relative">
              <CreditCard className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Số căn cước công dân"
                value={newKhach.cccd}
                onChange={(e) =>
                  setNewKhach({ ...newKhach, cccd: e.target.value })
                }
                className="w-full pl-10 pr-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Số điện thoại
            </label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Số điện thoại liên hệ"
                value={newKhach.soDienThoai}
                onChange={(e) =>
                  setNewKhach({ ...newKhach, soDienThoai: e.target.value })
                }
                className="w-full pl-10 pr-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Giới tính
            </label>
            <div className="relative">
              <User2 className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <select
                value={newKhach.gioiTinh}
                onChange={(e) =>
                  setNewKhach({ ...newKhach, gioiTinh: e.target.value })
                }
                className="w-full pl-10 pr-8 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200 appearance-none"
              >
                <option value="Nam">Nam</option>
                <option value="Nữ">Nữ</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Phòng *
            </label>
            <div className="relative">
              <Home className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <select
                value={newKhach.maPhong}
                onChange={(e) =>
                  setNewKhach({ ...newKhach, maPhong: e.target.value })
                }
                className="w-full pl-10 pr-8 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200 appearance-none"
              >
                <option value="">Chọn phòng</option>
                {getAvailableRooms().map((p) => (
                  <option key={p.maPhong} value={p.maPhong}>
                    {p.maPhong} - {p.tenKhu} ({p.soNguoi}/{p.sucChua})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            onClick={handleAddKhach}
            className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-semibold px-6 py-3 rounded-xl transition-all duration-200 transform hover:scale-105 hover:shadow-lg flex items-center gap-2"
          >
            <UserPlus className="w-4 h-4" />
            Thêm khách trọ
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
              placeholder="Tìm kiếm theo tên, mã khách, CCCD, SĐT..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200"
            />
          </div>

          <div className="relative">
            <Home className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <select
              value={filterRoom}
              onChange={(e) => setFilterRoom(e.target.value)}
              className="w-full pl-10 pr-8 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200 appearance-none"
            >
              <option value="all">Tất cả phòng</option>
              {phongTro.map((p) => (
                <option key={p.maPhong} value={p.maPhong}>
                  {p.maPhong} - {p.tenKhu}
                </option>
              ))}
            </select>
          </div>

          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <select
              value={filterGender}
              onChange={(e) => setFilterGender(e.target.value)}
              className="w-full pl-10 pr-8 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200 appearance-none"
            >
              <option value="all">Tất cả giới tính</option>
              <option value="Nam">Nam</option>
              <option value="Nữ">Nữ</option>
            </select>
          </div>
        </div>
      </div>

      {/* Tenants Table */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden">
        <div className="p-6 border-b border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
              Danh sách khách trọ ({filteredKhach.length})
            </h3>
            <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
              <User2 className="w-4 h-4 text-blue-500" />
              {khachTro.filter((k) => k.gioiTinh === "Nam").length} nam |
              <User className="w-4 h-4 text-pink-500" />
              {khachTro.filter((k) => k.gioiTinh === "Nữ").length} nữ
            </div>
          </div>
        </div>
            
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-gray-50 dark:bg-gray-700/50">
              <tr>
                <th className="py-4 px-6 text-left text-sm font-semibold text-gray-600 dark:text-gray-300 border-b border-gray-200 dark:border-gray-600">
                  Thông tin khách
                </th>
                <th className="py-4 px-6 text-left text-sm font-semibold text-gray-600 dark:text-gray-300 border-b border-gray-200 dark:border-gray-600">
                  Giới tính
                </th>
                <th className="py-4 px-6 text-left text-sm font-semibold text-gray-600 dark:text-gray-300 border-b border-gray-200 dark:border-gray-600">
                  CCCD/CMND
                </th>
                <th className="py-4 px-6 text-left text-sm font-semibold text-gray-600 dark:text-gray-300 border-b border-gray-200 dark:border-gray-600">
                  Liên hệ
                </th>
                <th className="py-4 px-6 text-left text-sm font-semibold text-gray-600 dark:text-gray-300 border-b border-gray-200 dark:border-gray-600">
                  Phòng
                </th>
                <th className="py-4 px-6 text-right text-sm font-semibold text-gray-600 dark:text-gray-300 border-b border-gray-200 dark:border-gray-600">
                  Thao tác
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
              {filteredKhach.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-12">
                    <div className="flex flex-col items-center justify-center">
                      <Users className="w-12 h-12 text-gray-300 dark:text-gray-600 mb-4" />
                      <p className="text-gray-500 dark:text-gray-400 text-lg">
                        {khachTro.length === 0
                          ? "Chưa có khách trọ nào."
                          : "Không tìm thấy khách trọ phù hợp."}
                      </p>
                      {khachTro.length === 0 && (
                        <p className="text-gray-400 dark:text-gray-500 text-sm mt-2">
                          Thêm khách trọ đầu tiên để bắt đầu quản lý.
                        </p>
                      )}
                    </div>
                  </td>
                </tr>
              ) : (
                filteredKhach.map((khach) => (
                  <tr
                    key={khach.maKhach}
                    className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors duration-200"
                  >
                    <td className="px-6 py-4 border-b border-gray-100 dark:border-gray-700">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center">
                          <User className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                        </div>
                        <div>
                          <div className="font-semibold text-gray-900 dark:text-white">
                            {khach.hoTen}
                          </div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">
                            #{khach.maKhach}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 border-b border-gray-100 dark:border-gray-700">
                      {getGenderBadge(khach.gioiTinh)}
                    </td>
                    <td className="px-6 py-4 text-gray-700 dark:text-gray-300 border-b border-gray-100 dark:border-gray-700">
                      <div className="flex items-center gap-2">
                        <CreditCard className="w-4 h-4 text-gray-400" />
                        {khach.cccd || "Chưa cập nhật"}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-700 dark:text-gray-300 border-b border-gray-100 dark:border-gray-700">
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-gray-400" />
                        {khach.soDienThoai || "Chưa cập nhật"}
                      </div>
                    </td>
                    <td className="px-6 py-4 border-b border-gray-100 dark:border-gray-700">
                      <div className="flex items-center gap-2">
                        <Home className="w-4 h-4 text-blue-500" />
                        <span className="font-medium text-blue-600 dark:text-blue-400">
                          {khach.maPhong}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right border-b border-gray-100 dark:border-gray-700">
                      <button
                        onClick={() => deleteKhach(khach.maKhach)}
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

export default KhachTro;
