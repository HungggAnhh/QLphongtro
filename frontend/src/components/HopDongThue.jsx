import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';

const HopDongThue = () => {
  const { khachTro } = useContext(AppContext);
  const [hopDongs, setHopDongs] = useState([]);
  const [newHD, setNewHD] = useState({
    maHD: '',
    maKhach: '',
    ngayLap: '',
    tienCoc: 0,
    trangThai: 'Đang hiệu lực'
  });

  const handleAdd = () => {
    if (!newHD.maHD || !newHD.maKhach || !newHD.ngayLap) {
      alert('Nhập đầy đủ thông tin.');
      return;
    }
    setHopDongs([...hopDongs, newHD]);
    setNewHD({ maHD: '', maKhach: '', ngayLap: '', tienCoc: 0, trangThai: 'Đang hiệu lực' });
  };

  const ketThuc = (maHD) => {
    setHopDongs(hopDongs.map(hd => hd.maHD === maHD ? { ...hd, trangThai: 'Kết thúc' } : hd));
  };

  return (
    <section className="p-4">
      <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Hợp đồng thuê</h2>
      <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 mb-4">
        <input type="text" placeholder="Mã HĐ" value={newHD.maHD} onChange={e => setNewHD({ ...newHD, maHD: e.target.value })} className="input" />
        <select value={newHD.maKhach} onChange={e => setNewHD({ ...newHD, maKhach: e.target.value })} className="input">
          <option value="">Chọn khách</option>
          {khachTro.map(k => (
            <option key={k.maKhach} value={k.maKhach}>{k.hoTen}</option>
          ))}
        </select>
        <input type="date" value={newHD.ngayLap} onChange={e => setNewHD({ ...newHD, ngayLap: e.target.value })} className="input" />
        <input type="number" placeholder="Tiền cọc" value={newHD.tienCoc} onChange={e => setNewHD({ ...newHD, tienCoc: e.target.value })} className="input" />
        <button onClick={handleAdd} className="bg-primary-600 text-white rounded px-4">Tạo HĐ</button>
      </div>
      <table className="w-full text-sm">
        <thead><tr className="text-left text-gray-500"><th>Mã</th><th>Khách</th><th>Ngày lập</th><th>Cọc</th><th>Trạng thái</th><th></th></tr></thead>
        <tbody>
          {hopDongs.map(hd => (
            <tr key={hd.maHD}>
              <td>{hd.maHD}</td>
              <td>{hd.maKhach}</td>
              <td>{hd.ngayLap}</td>
              <td>{hd.tienCoc}</td>
              <td>{hd.trangThai}</td>
              <td>
                {hd.trangThai === 'Đang hiệu lực' && (
                  <button onClick={() => ketThuc(hd.maHD)} className="text-red-500">Kết thúc</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
};

export default HopDongThue;
