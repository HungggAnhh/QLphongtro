import React, { useState } from 'react';

const NguoiDung = () => {
  const [nguoiDungs, setNguoiDungs] = useState([]);
  const [newUser, setNewUser] = useState({
    maNguoiDung: '',
    tenDangNhap: '',
    matKhau: '',
    vaiTro: 'Quản trị'
  });

  const handleAdd = () => {
    if (!newUser.maNguoiDung || !newUser.tenDangNhap || !newUser.matKhau) {
      alert('Vui lòng nhập đầy đủ thông tin.');
      return;
    }

    setNguoiDungs([...nguoiDungs, newUser]);
    setNewUser({ maNguoiDung: '', tenDangNhap: '', matKhau: '', vaiTro: 'Quản trị' });
  };

  const handleDelete = (maNguoiDung) => {
    if (confirm(`Xoá người dùng ${maNguoiDung}?`)) {
      setNguoiDungs(nguoiDungs.filter(u => u.maNguoiDung !== maNguoiDung));
    }
  };

  return (
    <section className="w-full min-h-screen bg-gray-100 dark:bg-gray-900 py-10 px-4">
      <div className="max-w-5xl mx-auto bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg">
        <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-6">
          Quản lý tài khoản người dùng
        </h2>

        {/* Form thêm tài khoản */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <input
            type="text"
            placeholder="Mã người dùng"
            value={newUser.maNguoiDung}
            onChange={(e) => setNewUser({ ...newUser, maNguoiDung: e.target.value })}
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          />
          <input
            type="text"
            placeholder="Tên đăng nhập"
            value={newUser.tenDangNhap}
            onChange={(e) => setNewUser({ ...newUser, tenDangNhap: e.target.value })}
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          />
          <input
            type="password"
            placeholder="Mật khẩu"
            value={newUser.matKhau}
            onChange={(e) => setNewUser({ ...newUser, matKhau: e.target.value })}
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          />
          <select
            value={newUser.vaiTro}
            onChange={(e) => setNewUser({ ...newUser, vaiTro: e.target.value })}
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          >
            <option value="Quản trị">Quản trị</option>
            <option value="Nhân viên">Nhân viên</option>
          </select>
        </div>

        <div className="text-right mb-6">
          <button
            onClick={handleAdd}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-md"
          >
            Thêm tài khoản
          </button>
        </div>

        {/* Bảng tài khoản */}
        <div className="overflow-x-auto">
          <table className="min-w-full text-base">
            <thead className="bg-gray-50 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
              <tr>
                <th className="px-4 py-2 text-left">Mã</th>
                <th className="px-4 py-2 text-left">Tên đăng nhập</th>
                <th className="px-4 py-2 text-left">Vai trò</th>
                <th className="px-4 py-2 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {nguoiDungs.length === 0 ? (
                <tr>
                  <td colSpan="4" className="text-center py-4 text-gray-500 dark:text-gray-400">
                    Chưa có tài khoản nào.
                  </td>
                </tr>
              ) : (
                nguoiDungs.map((user) => (
                  <tr key={user.maNguoiDung}>
                    <td className="px-4 py-2">{user.maNguoiDung}</td>
                    <td className="px-4 py-2">{user.tenDangNhap}</td>
                    <td className="px-4 py-2">{user.vaiTro}</td>
                    <td className="px-4 py-2 text-right">
                      <button
                        onClick={() => handleDelete(user.maNguoiDung)}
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

export default NguoiDung;
