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
      alert('Vui lòng nhập đầy đủ.');
      return;
    }

    setThanhToan([...thanhToan, newTT]);
    setNewTT({ maTT: '', maKhach: '', thang: '', tongTien: 0, trangThai: 'Chưa thanh toán', ngayThanhToan: '' });
  };

  const handleThanhToan = (maTT) => {
    const ngay = new Date().toISOString().slice(0, 10);
    setThanhToan(thanhToan.map(t =>
      t.maTT === maTT ? { ...t, trangThai: 'Đã thanh toán', ngayThanhToan: ngay } : t
    ));
  };

  return (
    <section className="w-full min-h-screen bg-gray-100 dark:bg-gray-900 py-10 px-4">
      <div className="max-w-6xl mx-auto bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg">
        <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-6">
          Quản lý Thanh toán
        </h2>

        {/* Form thêm thanh toán */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
          <input
            placeholder="Mã TT"
            value={newTT.maTT}
            onChange={e => setNewTT({ ...newTT, maTT: e.target.value })}
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          />
          <select
            value={newTT.maKhach}
            onChange={e => setNewTT({ ...newTT, maKhach: e.target.value })}
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          >
            <option value="">Chọn khách</option>
            {khachTro.map(k => (
              <option key={k.maKhach} value={k.maKhach}>{k.hoTen}</option>
            ))}
          </select>
          <input
            type="month"
            value={newTT.thang}
            onChange={e => setNewTT({ ...newTT, thang: e.target.value })}
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          />
          <input
            type="number"
            placeholder="Tổng tiền"
            value={newTT.tongTien}
            onChange={e => setNewTT({ ...newTT, tongTien: e.target.value })}
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          />
          <button
            onClick={handleAdd}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2 rounded-md"
          >
            Thêm TT
          </button>
        </div>

        {/* Bảng danh sách thanh toán */}
        <div className="overflow-x-auto">
          <table className="min-w-full text-base">
            <thead className="bg-gray-50 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
              <tr>
                <th className="py-2 px-4 text-left">Mã</th>
                <th className="py-2 px-4 text-left">Khách</th>
                <th className="py-2 px-4 text-left">Tháng</th>
                <th className="py-2 px-4 text-left">Tổng tiền</th>
                <th className="py-2 px-4 text-left">Trạng thái</th>
                <th className="py-2 px-4 text-left">Ngày TT</th>
                <th className="py-2 px-4 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {thanhToan.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center py-4 text-gray-500 dark:text-gray-400">
                    Chưa có thanh toán nào.
                  </td>
                </tr>
              ) : (
                thanhToan.map(t => (
                  <tr key={t.maTT}>
                    <td className="px-4 py-2">{t.maTT}</td>
                    <td className="px-4 py-2">{t.maKhach}</td>
                    <td className="px-4 py-2">{t.thang}</td>
                    <td className="px-4 py-2">{parseInt(t.tongTien).toLocaleString()} đ</td>
                    <td className="px-4 py-2">{t.trangThai}</td>
                    <td className="px-4 py-2">{t.ngayThanhToan || '-'}</td>
                    <td className="px-4 py-2 text-right">
                      {t.trangThai === 'Chưa thanh toán' && (
                        <button
                          onClick={() => handleThanhToan(t.maTT)}
                          className="text-green-600 hover:underline"
                        >
                          Thu tiền
                        </button>
                      )}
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

export default ThanhToan;
