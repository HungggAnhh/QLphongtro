import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';

const KhachTro = () => {
  const { khachTro, setKhachTro, phongTro, setPhongTro } = useContext(AppContext);

  const [newKhach, setNewKhach] = useState({
    maKhach: '',
    hoTen: '',
    cccd: '',
    soDienThoai: '',
    gioiTinh: 'Nam',
    maPhong: ''
  });

  const handleAddKhach = () => {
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

  const deleteKhach = (maKhach) => {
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
  };

  return (
    <section className="w-full min-h-screen bg-gray-100 dark:bg-gray-900 py-10 px-4">
      <div className="max-w-6xl mx-auto bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg">
        <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-6">
          Quản lý Khách trọ
        </h2>

        {/* Form thêm khách */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <input
            type="text"
            placeholder="Mã khách"
            value={newKhach.maKhach}
            onChange={(e) => setNewKhach({ ...newKhach, maKhach: e.target.value })}
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          />
          <input
            type="text"
            placeholder="Họ tên"
            value={newKhach.hoTen}
            onChange={(e) => setNewKhach({ ...newKhach, hoTen: e.target.value })}
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          />
          <input
            type="text"
            placeholder="CCCD"
            value={newKhach.cccd}
            onChange={(e) => setNewKhach({ ...newKhach, cccd: e.target.value })}
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          />
          <input
            type="text"
            placeholder="Số điện thoại"
            value={newKhach.soDienThoai}
            onChange={(e) => setNewKhach({ ...newKhach, soDienThoai: e.target.value })}
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          />
          <select
            value={newKhach.gioiTinh}
            onChange={(e) => setNewKhach({ ...newKhach, gioiTinh: e.target.value })}
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          >
            <option value="Nam">Nam</option>
            <option value="Nữ">Nữ</option>
          </select>
          <select
            value={newKhach.maPhong}
            onChange={(e) => setNewKhach({ ...newKhach, maPhong: e.target.value })}
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          >
            <option value="">Chọn phòng</option>
            {phongTro.map(p => (
              <option key={p.maPhong} value={p.maPhong}>{p.maPhong}</option>
            ))}
          </select>
          <div className="md:col-span-3 text-right">
            <button
              onClick={handleAddKhach}
              className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-md"
            >
              Thêm khách
            </button>
          </div>
        </div>

        {/* Bảng danh sách khách */}
        <div className="overflow-x-auto bg-white dark:bg-gray-800 rounded-lg shadow">
          <table className="min-w-full text-base">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr className="text-left text-gray-600 dark:text-gray-300">
                <th className="py-2 px-4">Mã</th>
                <th className="py-2 px-4">Họ tên</th>
                <th className="py-2 px-4">Giới tính</th>
                <th className="py-2 px-4">CCCD</th>
                <th className="py-2 px-4">SĐT</th>
                <th className="py-2 px-4">Phòng</th>
                <th className="py-2 px-4 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {khachTro.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center py-4 text-gray-500 dark:text-gray-400">
                    Chưa có khách nào.
                  </td>
                </tr>
              ) : (
                khachTro.map((khach) => (
                  <tr key={khach.maKhach}>
                    <td className="px-4 py-2">{khach.maKhach}</td>
                    <td className="px-4 py-2">{khach.hoTen}</td>
                    <td className="px-4 py-2">{khach.gioiTinh}</td>
                    <td className="px-4 py-2">{khach.cccd}</td>
                    <td className="px-4 py-2">{khach.soDienThoai}</td>
                    <td className="px-4 py-2">{khach.maPhong}</td>
                    <td className="px-4 py-2 text-right">
                      <button
                        onClick={() => deleteKhach(khach.maKhach)}
                        className="text-red-600 hover:underline"
                      >
                        <i className="fas fa-trash-alt"></i> Xoá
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
