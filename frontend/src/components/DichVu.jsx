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
    <section className="w-full min-h-screen bg-gray-100 dark:bg-gray-900 py-10 px-4">
      <div className="max-w-5xl mx-auto bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg">
        <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-6">
          Quản lý Dịch vụ
        </h2>

        {/* Form thêm dịch vụ */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <input
            placeholder="Mã DV"
            value={newDV.maDV}
            onChange={e => setNewDV({ ...newDV, maDV: e.target.value })}
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          />
          <input
            placeholder="Tên DV"
            value={newDV.tenDV}
            onChange={e => setNewDV({ ...newDV, tenDV: e.target.value })}
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          />
          <input
            type="number"
            placeholder="Giá"
            value={newDV.donGia}
            onChange={e => setNewDV({ ...newDV, donGia: e.target.value })}
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          />
          <input
            placeholder="Đơn vị"
            value={newDV.donVi}
            onChange={e => setNewDV({ ...newDV, donVi: e.target.value })}
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          />
        </div>

        <div className="text-right mb-6">
          <button
            onClick={handleAdd}
            className="bg-green-600 hover:bg-green-700 text-white font-semibold px-5 py-2 rounded-md"
          >
            Thêm dịch vụ
          </button>
        </div>

        {/* Bảng danh sách dịch vụ */}
        <div className="overflow-x-auto">
          <table className="min-w-full text-base">
            <thead className="bg-gray-50 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
              <tr>
                <th className="py-2 px-4 text-left">Mã</th>
                <th className="py-2 px-4 text-left">Tên</th>
                <th className="py-2 px-4 text-left">Giá</th>
                <th className="py-2 px-4 text-left">Đơn vị</th>
                <th className="py-2 px-4 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {dichVu.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center py-4 text-gray-500 dark:text-gray-400">
                    Chưa có dịch vụ nào.
                  </td>
                </tr>
              ) : (
                dichVu.map(dv => (
                  <tr key={dv.maDV}>
                    <td className="px-4 py-2">{dv.maDV}</td>
                    <td className="px-4 py-2">{dv.tenDV}</td>
                    <td className="px-4 py-2">{parseFloat(dv.donGia).toLocaleString()} đ</td>
                    <td className="px-4 py-2">{dv.donVi}</td>
                    <td className="px-4 py-2 text-right">
                      <button
                        onClick={() => handleDelete(dv.maDV)}
                        className="text-red-600 hover:underline"
                      >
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

export default DichVu;
