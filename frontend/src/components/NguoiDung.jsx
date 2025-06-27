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
    setNguoiDungs(nguoiDungs.filter(u => u.maNguoiDung !== maNguoiDung));
  };

  return (
    <section className="p-4 max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Quản lý tài khoản</h2>
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-4">
        <input
          type="text"
          placeholder="Mã người dùng"
          value={newUser.maNguoiDung}
          onChange={(e) => setNewUser({ ...newUser, maNguoiDung: e.target.value })}
          className="input"
        />
        <input
          type="text"
          placeholder="Tên đăng nhập"
          value={newUser.tenDangNhap}
          onChange={(e) => setNewUser({ ...newUser, tenDangNhap: e.target.value })}
          className="input"
        />
        <input
          type="password"
          placeholder="Mật khẩu"
          value={newUser.matKhau}
          onChange={(e) => setNewUser({ ...newUser, matKhau: e.target.value })}
          className="input"
        />
        <select
          value={newUser.vaiTro}
          onChange={(e) => setNewUser({ ...newUser, vaiTro: e.target.value })}
          className="input"
        >
          <option value="Quản trị">Quản trị</option>
          <option value="Nhân viên">Nhân viên</option>
        </select>
      </div>
      <button
        onClick={handleAdd}
        className="px-4 py-2 mb-4 bg-primary-600 text-white rounded hover:bg-primary-700"
      >
        Thêm tài khoản
      </button>

      <table className="w-full text-sm text-left">
        <thead className="bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
          <tr>
            <th className="px-4 py-2">Mã</th>
            <th>Tên đăng nhập</th>
            <th>Vai trò</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {nguoiDungs.map((user, idx) => (
            <tr key={idx} className="border-t dark:border-gray-700">
              <td className="px-4 py-2">{user.maNguoiDung}</td>
              <td>{user.tenDangNhap}</td>
              <td>{user.vaiTro}</td>
              <td>
                <button
                  onClick={() => handleDelete(user.maNguoiDung)}
                  className="text-red-500 hover:text-red-700"
                >
                  Xoá
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
};

export default NguoiDung;
