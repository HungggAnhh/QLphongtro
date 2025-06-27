import React, { useState } from 'react';

const DichVu = () => {
  const [dichVu, setDichVu] = useState([]);
  const [newDV, setNewDV] = useState({ maDV: '', tenDV: '', donGia: 0, donVi: '' });

  const handleAdd = () => {
    if (!newDV.maDV || !newDV.tenDV) {
      alert('Nhập đầy đủ thông tin.');
      return;
    }
    setDichVu([...dichVu, newDV]);
    setNewDV({ maDV: '', tenDV: '', donGia: 0, donVi: '' });
  };

  const handleDelete = (ma) => setDichVu(dichVu.filter(dv => dv.maDV !== ma));

  return (
    <section className="p-4">
      <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Danh sách dịch vụ</h2>
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 mb-4">
        <input placeholder="Mã DV" value={newDV.maDV} onChange={e => setNewDV({ ...newDV, maDV: e.target.value })} className="input" />
        <input placeholder="Tên DV" value={newDV.tenDV} onChange={e => setNewDV({ ...newDV, tenDV: e.target.value })} className="input" />
        <input type="number" placeholder="Giá" value={newDV.donGia} onChange={e => setNewDV({ ...newDV, donGia: e.target.value })} className="input" />
        <input placeholder="Đơn vị" value={newDV.donVi} onChange={e => setNewDV({ ...newDV, donVi: e.target.value })} className="input" />
      </div>
      <button onClick={handleAdd} className="bg-green-600 text-white px-4 py-2 rounded mb-4">Thêm dịch vụ</button>
      <table className="w-full text-sm">
        <thead><tr className="text-left text-gray-500"><th>Mã</th><th>Tên</th><th>Giá</th><th>Đơn vị</th><th></th></tr></thead>
        <tbody>
          {dichVu.map(dv => (
            <tr key={dv.maDV}>
              <td>{dv.maDV}</td>
              <td>{dv.tenDV}</td>
              <td>{dv.donGia}</td>
              <td>{dv.donVi}</td>
              <td><button onClick={() => handleDelete(dv.maDV)} className="text-red-500">Xoá</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
};

export default DichVu;
