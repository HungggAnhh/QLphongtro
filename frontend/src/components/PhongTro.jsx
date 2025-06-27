import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';

const PhongTro = () => {
  const { phongTro, setPhongTro } = useContext(AppContext);
  const [newPhong, setNewPhong] = useState({ maPhong: '', tenKhu: '', sucChua: 1 });

  const handleAddPhong = () => {
    if (!newPhong.maPhong || !newPhong.tenKhu) {
      alert('Vui lòng nhập đầy đủ mã phòng và tên khu.');
      return;
    }

    const newItem = {
      ...newPhong,
      soNguoi: 0,
      trangThai: 'Trống'
    };

    setPhongTro([...phongTro, newItem]);
    setNewPhong({ maPhong: '', tenKhu: '', sucChua: 1 });
  };

  const deletePhong = (maPhong) => {
    if (confirm(`Xoá phòng ${maPhong}?`)) {
      setPhongTro(phongTro.filter(p => p.maPhong !== maPhong));
    }
  };

  return (
    <section className="fade-in px-4 py-6 max-w-6xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Quản lý phòng trọ</h2>

      {/* Form thêm phòng */}
      <div className="mb-6 bg-white dark:bg-gray-800 p-4 rounded-lg shadow flex flex-col sm:flex-row gap-4">
        <input
          type="text"
          placeholder="Mã phòng"
          value={newPhong.maPhong}
          onChange={(e) => setNewPhong({ ...newPhong, maPhong: e.target.value })}
          className="rounded-md border border-gray-300 dark:border-gray-600 p-2 w-full sm:w-1/5 dark:bg-gray-700 text-gray-900 dark:text-white"
        />
        <input
          type="text"
          placeholder="Tên khu"
          value={newPhong.tenKhu}
          onChange={(e) => setNewPhong({ ...newPhong, tenKhu: e.target.value })}
          className="rounded-md border border-gray-300 dark:border-gray-600 p-2 w-full sm:w-1/3 dark:bg-gray-700 text-gray-900 dark:text-white"
        />
        <input
          type="number"
          min={1}
          value={newPhong.sucChua}
          onChange={(e) => setNewPhong({ ...newPhong, sucChua: parseInt(e.target.value) })}
          className="rounded-md border border-gray-300 dark:border-gray-600 p-2 w-full sm:w-1/6 dark:bg-gray-700 text-gray-900 dark:text-white"
        />
        <button
          onClick={handleAddPhong}
          className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700"
        >
          Thêm phòng
        </button>
      </div>

      {/* Bảng danh sách phòng */}
      <div className="overflow-x-auto bg-white dark:bg-gray-800 rounded-lg shadow">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-700">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Mã phòng</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Tên khu</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Sức chứa</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Số người</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Trạng thái</th>
              <th className="px-6 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {phongTro.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center py-4 text-gray-500 dark:text-gray-400">
                  Chưa có phòng nào.
                </td>
              </tr>
            ) : (
              phongTro.map((phong) => (
                <tr key={phong.maPhong}>
                  <td className="px-6 py-4 text-sm text-gray-900 dark:text-white">{phong.maPhong}</td>
                  <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-300">{phong.tenKhu}</td>
                  <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-300">{phong.sucChua}</td>
                  <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-300">{phong.soNguoi}</td>
                  <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-300">{phong.trangThai}</td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => deletePhong(phong.maPhong)}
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

export default PhongTro;
