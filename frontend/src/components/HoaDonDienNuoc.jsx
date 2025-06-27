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
    <section className="p-4 max-w-6xl mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Hóa đơn điện - nước</h2>
      <div className="grid grid-cols-2 sm:grid-cols-6 gap-2 mb-4">
        <select value={newHD.maPhong} onChange={e => setNewHD({ ...newHD, maPhong: e.target.value })} className="input">
          <option value="">Chọn phòng</option>
          {phongTro.map(p => (
            <option key={p.maPhong} value={p.maPhong}>{p.maPhong}</option>
          ))}
        </select>
        <input type="month" value={newHD.thang} onChange={e => setNewHD({ ...newHD, thang: e.target.value })} className="input" />
        <input type="number" placeholder="Điện cũ" value={newHD.dienCu} onChange={e => setNewHD({ ...newHD, dienCu: +e.target.value })} className="input" />
        <input type="number" placeholder="Điện mới" value={newHD.dienMoi} onChange={e => setNewHD({ ...newHD, dienMoi: +e.target.value })} className="input" />
        <input type="number" placeholder="Nước cũ" value={newHD.nuocCu} onChange={e => setNewHD({ ...newHD, nuocCu: +e.target.value })} className="input" />
        <input type="number" placeholder="Nước mới" value={newHD.nuocMoi} onChange={e => setNewHD({ ...newHD, nuocMoi: +e.target.value })} className="input" />
      </div>
      <button onClick={handleAdd} className="mb-4 px-4 py-2 bg-primary-600 text-white rounded hover:bg-primary-700">
        Tính hóa đơn
      </button>
      <table className="w-full text-sm text-left">
        <thead className="bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
          <tr>
            <th className="px-4 py-2">Phòng</th>
            <th>Tháng</th>
            <th>Điện</th>
            <th>Nước</th>
            <th>Tổng tiền</th>
          </tr>
        </thead>
        <tbody>
          {hoaDon.map((hd, idx) => (
            <tr key={idx} className="border-t dark:border-gray-700">
              <td className="px-4 py-2">{hd.maPhong}</td>
              <td>{hd.thang}</td>
              <td>{hd.dienTieuThu} kWh</td>
              <td>{hd.nuocTieuThu} m³</td>
              <td>{hd.tongTien.toLocaleString()} đ</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
};

export default HoaDonDienNuoc;
