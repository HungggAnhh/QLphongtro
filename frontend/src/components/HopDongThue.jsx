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
    <section className="w-full min-h-screen bg-gray-100 dark:bg-gray-900 py-10 px-4">
      <div className="max-w-5xl mx-auto bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg">
        <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-8">
          Quản lý Hợp đồng thuê
        </h2>

        {/* Form thêm hợp đồng */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
          <input
            type="text"
            placeholder="Mã HĐ"
            value={newHD.maHD}
            onChange={e => setNewHD({ ...newHD, maHD: e.target.value })}
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          />
          <select
            value={newHD.maKhach}
            onChange={e => setNewHD({ ...newHD, maKhach: e.target.value })}
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          >
            <option value="">Chọn khách</option>
            {khachTro.map(k => (
              <option key={k.maKhach} value={k.maKhach}>{k.hoTen}</option>
            ))}
          </select>
          <input
            type="date"
            value={newHD.ngayLap}
            onChange={e => setNewHD({ ...newHD, ngayLap: e.target.value })}
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          />
          <input
            type="number"
            placeholder="Tiền cọc"
            value={newHD.tienCoc}
            onChange={e => setNewHD({ ...newHD, tienCoc: e.target.value })}
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          />
          <button
            onClick={handleAdd}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-md px-4 py-2"
          >
            Tạo HĐ
          </button>
        </div>

        {/* Danh sách hợp đồng */}
        <div className="overflow-x-auto">
          <table className="w-full text-base table-auto">
            <thead>
              <tr className="text-gray-600 dark:text-gray-300 text-left border-b">
                <th className="py-2">Mã HĐ</th>
                <th>Khách</th>
                <th>Ngày lập</th>
                <th>Tiền cọc</th>
                <th>Trạng thái</th>
                <th>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {hopDongs.map(hd => (
                <tr key={hd.maHD} className="border-t dark:border-gray-700">
                  <td className="py-2">{hd.maHD}</td>
                  <td>{hd.maKhach}</td>
                  <td>{hd.ngayLap}</td>
                  <td>{parseFloat(hd.tienCoc).toLocaleString()} đ</td>
                  <td>{hd.trangThai}</td>
                  <td>
                    {hd.trangThai === 'Đang hiệu lực' && (
                      <button
                        onClick={() => ketThuc(hd.maHD)}
                        className="text-red-600 hover:underline"
                      >
                        Kết thúc
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {hopDongs.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center text-gray-500 py-4">
                    Chưa có hợp đồng nào.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default HopDongThue;
