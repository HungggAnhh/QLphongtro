import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';

const ThanhToan = () => {
  const { khachTro, thanhToan, setThanhToan } = useContext(AppContext);

  const [newTT, setNewTT] = useState({
    maTT: '',
    maKhach: '',
    thang: '',
    tongTien: 0,
    trangThai: 'Chưa thanh toán',
    ngayThanhToan: ''
  });

  const handleAdd = () => {
    if (!newTT.maTT || !newTT.maKhach || !newTT.thang) {
      alert('Nhập đầy đủ.');
      return;
    }
    setThanhToan([...thanhToan, newTT]);
    setNewTT({ maTT: '', maKhach: '', thang: '', tongTien: 0, trangThai: 'Chưa thanh toán', ngayThanhToan: '' });
  };

  const handleThanhToan = (maTT) => {
    const ngay = new Date().toISOString().slice(0, 10);
    setThanhToan(thanhToan.map(t => t.maTT === maTT ? { ...t, trangThai: 'Đã thanh toán', ngayThanhToan: ngay } : t));
  };

  return (
    <section className="p-4">
      <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Thanh toán</h2>
      <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 mb-4">
        <input placeholder="Mã TT" value={newTT.maTT} onChange={e => setNewTT({ ...newTT, maTT: e.target.value })} className="input" />
        <select value={newTT.maKhach} onChange={e => setNewTT({ ...newTT, maKhach: e.target.value })} className="input">
          <option value="">Chọn khách</option>
          {khachTro.map(k => <option key={k.maKhach} value={k.maKhach}>{k.hoTen}</option>)}
        </select>
        <input type="month" value={newTT.thang} onChange={e => setNewTT({ ...newTT, thang: e.target.value })} className="input" />
        <input type="number" placeholder="Tổng tiền" value={newTT.tongTien} onChange={e => setNewTT({ ...newTT, tongTien: e.target.value })} className="input" />
        <button onClick={handleAdd} className="bg-primary-600 text-white px-4 rounded">Thêm TT</button>
      </div>
      <table className="w-full text-sm">
        <thead><tr className="text-left text-gray-500"><th>Mã</th><th>Khách</th><th>Tháng</th><th>Tổng</th><th>Trạng thái</th><th></th></tr></thead>
        <tbody>
          {thanhToan.map(t => (
            <tr key={t.maTT}>
              <td>{t.maTT}</td>
              <td>{t.maKhach}</td>
              <td>{t.thang}</td>
              <td>{parseInt(t.tongTien).toLocaleString()} đ</td>
              <td>{t.trangThai}</td>
              <td>
                {t.trangThai === 'Chưa thanh toán' && (
                  <button onClick={() => handleThanhToan(t.maTT)} className="text-green-600">Thu tiền</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
};

export default ThanhToan;
