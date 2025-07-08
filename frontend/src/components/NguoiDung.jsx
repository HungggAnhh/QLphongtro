import React, { useState, useEffect } from "react";
import axios from "axios";

const NguoiDung = () => {
  const [taiKhoanList, setTaiKhoanList] = useState([]);
  const [newTaiKhoan, setNewTaiKhoan] = useState({
    maNguoiDung: "",
    tenDangNhap: "",
    matKhau: "",
    vaiTro: "Quản trị",
  });
  const [editing, setEditing] = useState(null);
  const [filterVaiTro, setFilterVaiTro] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => {
    axios.get("http://localhost:8080/api/tai-khoan").then((res) => {
      setTaiKhoanList(res.data);
    });
  }, []);

  const handleAdd = () => {
    if (
      !newTaiKhoan.tenDangNhap ||
      !newTaiKhoan.matKhau ||
      !newTaiKhoan.maNguoiDung
    ) {
      alert("Vui lòng nhập đầy đủ thông tin");
      return;
    }

    if (newTaiKhoan.matKhau.length < 6) {
      alert("Mật khẩu phải có ít nhất 6 ký tự");
      return;
    }

    axios
      .post("http://localhost:8080/api/tai-khoan", newTaiKhoan)
      .then((res) => {
        setTaiKhoanList([...taiKhoanList, res.data]);
        setNewTaiKhoan({
          maNguoiDung: "",
          tenDangNhap: "",
          matKhau: "",
          vaiTro: "Quản trị",
        });
        setCurrentPage(1);
      })
      .catch((err) => {
        if (err.response && err.response.data) {
          alert("Lỗi: " + err.response.data);
        } else {
          alert("Lỗi thêm tài khoản");
        }
      });
  };

  const handleUpdate = () => {
    axios
      .put(
        `http://localhost:8080/api/tai-khoan/${editing.tenDangNhap}`,
        editing
      )
      .then((res) => {
        const updated = taiKhoanList.map((tk) =>
          tk.tenDangNhap === editing.tenDangNhap ? res.data : tk
        );
        setTaiKhoanList(updated);
        setEditing(null);
      })
      .catch((err) => {
        alert("Lỗi khi cập nhật tài khoản");
      });
  };

  const handleDelete = (tenDangNhap) => {
    if (window.confirm("Bạn có chắc chắn xoá tài khoản này?")) {
      axios
        .delete(`http://localhost:8080/api/tai-khoan/${tenDangNhap}`)
        .then(() => {
          setTaiKhoanList(
            taiKhoanList.filter((tk) => tk.tenDangNhap !== tenDangNhap)
          );
        });
    }
  };

  const filteredList = taiKhoanList.filter((tk) =>
    filterVaiTro
      ? tk.vaiTro?.toLowerCase().trim() === filterVaiTro.toLowerCase().trim()
      : true
  );
  const paginated = filteredList.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );
  const totalPages = Math.ceil(filteredList.length / itemsPerPage);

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
            value={newTaiKhoan.maNguoiDung}
            onChange={(e) =>
              setNewTaiKhoan({ ...newTaiKhoan, maNguoiDung: e.target.value })
            }
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          />
          <input
            type="text"
            placeholder="Tên đăng nhập"
            value={newTaiKhoan.tenDangNhap}
            onChange={(e) =>
              setNewTaiKhoan({ ...newTaiKhoan, tenDangNhap: e.target.value })
            }
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          />
          <input
            type="password"
            placeholder="Mật khẩu"
            value={newTaiKhoan.matKhau}
            onChange={(e) =>
              setNewTaiKhoan({ ...newTaiKhoan, matKhau: e.target.value })
            }
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          />
          <select
            value={newTaiKhoan.vaiTro}
            onChange={(e) =>
              setNewTaiKhoan({ ...newTaiKhoan, vaiTro: e.target.value })
            }
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          >
            <option value="Quản trị">Quản trị</option>
            <option value="Người dùng">Người dùng</option>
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

        {/* Bộ lọc vai trò */}
        <div className="mb-4">
          <select
            value={filterVaiTro}
            onChange={(e) => setFilterVaiTro(e.target.value)}
            className="border px-3 py-1 rounded"
          >
            <option value="">Tất cả vai trò</option>
            <option value="Quản trị">Quản trị</option>
            <option value="Người dùng">Người dùng</option>
          </select>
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
              {paginated.length === 0 ? (
                <tr>
                  <td
                    colSpan="4"
                    className="text-center py-4 text-gray-500 dark:text-gray-400"
                  >
                    Chưa có tài khoản nào.
                  </td>
                </tr>
              ) : (
                paginated.map((user) => (
                  <tr key={user.tenDangNhap}>
                    <td className="px-4 py-2">{user.maNguoiDung}</td>
                    <td className="px-4 py-2">{user.tenDangNhap}</td>
                    <td className="px-4 py-2">{user.vaiTro}</td>
                    <td className="px-4 py-2 text-right">
                      <button
                        onClick={() => setEditing(user)}
                        className="text-yellow-600 mr-2"
                      >
                        Sửa
                      </button>
                      <button
                        onClick={() => handleDelete(user.tenDangNhap)}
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

          {/* Form cập nhật */}
          {editing && (
            <div className="mt-6 border-t pt-4">
              <h3 className="text-lg font-semibold mb-2">Cập nhật tài khoản</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <input
                  value={editing.matKhau}
                  onChange={(e) =>
                    setEditing({ ...editing, matKhau: e.target.value })
                  }
                  className="border p-2 rounded"
                  placeholder="Mật khẩu"
                />
                <select
                  value={editing.vaiTro}
                  onChange={(e) =>
                    setEditing({ ...editing, vaiTro: e.target.value })
                  }
                  className="border p-2 rounded"
                >
                  <option value="Quản trị">Quản trị</option>
                  <option value="Người dùng">Người dùng</option>
                </select>
                <button
                  onClick={handleUpdate}
                  className="bg-green-600 text-white px-4 py-2 rounded"
                >
                  Lưu cập nhật
                </button>
              </div>
            </div>
          )}

          {/* Phân trang */}
          <div className="mt-4 flex gap-2">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
              <button
                key={num}
                onClick={() => setCurrentPage(num)}
                className={`px-3 py-1 border rounded ${
                  currentPage === num ? "bg-blue-500 text-white" : ""
                }`}
              >
                {num}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default NguoiDung;
