import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';

const HoaDonDienNuoc = () => {
  const { phongTro } = useContext(AppContext);
  const [hoaDon, setHoaDon] = useState([]);
  const [newHD, setNewHD] = useState({
    maPhong: '',
    thang: '',
    dienCu: 0,
    dienMoi: 0,
    nuocCu: 0,
    nuocMoi: 0,
  });

  const handleAdd = () => {
    if (!newHD.maPhong || !newHD.thang) {
      alert('Vui lòng nhập đủ thông tin.');
      return;
    }
    const dienTieuThu = newHD.dienMoi - newHD.dienCu;
    const nuocTieuThu = newHD.nuocMoi - newHD.nuocCu;
    const tongTien = dienTieuThu * 3500 + nuocTieuThu * 18000;

    setHoaDon([
      ...hoaDon,
      {
        ...newHD,
        dienTieuThu,
        nuocTieuThu,
        tongTien,
      },
    ]);

    setNewHD({
      maPhong: '',
      thang: '',
      dienCu: 0,
      dienMoi: 0,
      nuocCu: 0,
      nuocMoi: 0,
    });
  };

  return (
    <section className="w-full min-h-screen bg-gray-100 dark:bg-gray-900 py-10 px-4">
      <div className="max-w-5xl mx-auto bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg">
        <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-6">
          Hóa đơn Điện - Nước
        </h2>

        {/* Form nhập dữ liệu */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4 mb-6">
          <select
            value={newHD.maPhong}
            onChange={e => setNewHD({ ...newHD, maPhong: e.target.value })}
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          >
            <option value="">Chọn phòng</option>
            {phongTro.map(p => (
              <option key={p.maPhong} value={p.maPhong}>{p.maPhong}</option>
            ))}
          </select>
          <input
            type="month"
            value={newHD.thang}
            onChange={e => setNewHD({ ...newHD, thang: e.target.value })}
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          />
          <input
            type="number"
            placeholder="Điện cũ"
            value={newHD.dienCu}
            onChange={e => setNewHD({ ...newHD, dienCu: +e.target.value })}
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          />
          <input
            type="number"
            placeholder="Điện mới"
            value={newHD.dienMoi}
            onChange={e => setNewHD({ ...newHD, dienMoi: +e.target.value })}
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          />
          <input
            type="number"
            placeholder="Nước cũ"
            value={newHD.nuocCu}
            onChange={e => setNewHD({ ...newHD, nuocCu: +e.target.value })}
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          />
          <input
            type="number"
            placeholder="Nước mới"
            value={newHD.nuocMoi}
            onChange={e => setNewHD({ ...newHD, nuocMoi: +e.target.value })}
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          />
        </div>

        {/* Nút tính hóa đơn */}
        <div className="text-right mb-6">
          <button
            onClick={handleAdd}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-md"
          >
            Tính hóa đơn
          </button>
        </div>

        {/* Bảng hiển thị hóa đơn */}
        <div className="overflow-x-auto">
          <table className="min-w-full text-base">
            <thead className="bg-gray-50 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
              <tr>
                <th className="px-4 py-2 text-left">Phòng</th>
                <th className="px-4 py-2 text-left">Tháng</th>
                <th className="px-4 py-2 text-left">Điện tiêu thụ</th>
                <th className="px-4 py-2 text-left">Nước tiêu thụ</th>
                <th className="px-4 py-2 text-left">Tổng tiền</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {hoaDon.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center py-4 text-gray-500 dark:text-gray-400">
                    Chưa có hóa đơn nào.
                  </td>
                </tr>
              ) : (
                hoaDon.map((hd, idx) => (
                  <tr key={idx}>
                    <td className="px-4 py-2">{hd.maPhong}</td>
                    <td className="px-4 py-2">{hd.thang}</td>
                    <td className="px-4 py-2">{hd.dienTieuThu} kWh</td>
                    <td className="px-4 py-2">{hd.nuocTieuThu} m³</td>
                    <td className="px-4 py-2">{hd.tongTien.toLocaleString()} đ</td>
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
