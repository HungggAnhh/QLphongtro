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

      // giảm số người trong phòng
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
    <section className="fade-in px-4 py-6 max-w-6xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Quản lý khách trọ</h2>

      {/* Form thêm khách */}
      <div className="mb-6 bg-white dark:bg-gray-800 p-4 rounded-lg shadow grid grid-cols-1 sm:grid-cols-3 gap-4">
        <input
          type="text"
          placeholder="Mã khách"
          value={newKhach.maKhach}
          onChange={(e) => setNewKhach({ ...newKhach, maKhach: e.target.value })}
          className="input"
        />
        <input
          type="text"
          placeholder="Họ tên"
          value={newKhach.hoTen}
          onChange={(e) => setNewKhach({ ...newKhach, hoTen: e.target.value })}
          className="input"
        />
        <input
          type="text"
          placeholder="CCCD"
          value={newKhach.cccd}
          onChange={(e) => setNewKhach({ ...newKhach, cccd: e.target.value })}
          className="input"
        />
        <input
          type="text"
          placeholder="Số điện thoại"
          value={newKhach.soDienThoai}
          onChange={(e) => setNewKhach({ ...newKhach, soDienThoai: e.target.value })}
          className="input"
        />
        <select
          value={newKhach.gioiTinh}
          onChange={(e) => setNewKhach({ ...newKhach, gioiTinh: e.target.value })}
          className="input"
        >
          <option value="Nam">Nam</option>
          <option value="Nữ">Nữ</option>
        </select>
        <select
          value={newKhach.maPhong}
          onChange={(e) => setNewKhach({ ...newKhach, maPhong: e.target.value })}
          className="input"
        >
          <option value="">Chọn phòng</option>
          {phongTro.map(p => (
            <option key={p.maPhong} value={p.maPhong}>{p.maPhong}</option>
          ))}
        </select>
        <div className="sm:col-span-3 text-right">
          <button
            onClick={handleAddKhach}
            className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700"
          >
            Thêm khách
          </button>
        </div>
      </div>

      {/* Bảng danh sách khách */}
      <div className="overflow-x-auto bg-white dark:bg-gray-800 rounded-lg shadow">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-700">
            <tr>
              <th className="th">Mã</th>
              <th className="th">Họ tên</th>
              <th className="th">Giới tính</th>
              <th className="th">CCCD</th>
              <th className="th">SĐT</th>
              <th className="th">Phòng</th>
              <th className="th"></th>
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
                  <td className="td">{khach.maKhach}</td>
                  <td className="td">{khach.hoTen}</td>
                  <td className="td">{khach.gioiTinh}</td>
                  <td className="td">{khach.cccd}</td>
                  <td className="td">{khach.soDienThoai}</td>
                  <td className="td">{khach.maPhong}</td>
                  <td className="td text-right">
                    <button
                      onClick={() => deleteKhach(khach.maKhach)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <i className="fas fa-trash-alt"></i>
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default KhachTro;
