import React, { useEffect, useState } from "react";
import axios from "axios";

const ThanhToan = () => {
  const [thanhToanList, setThanhToanList] = useState([]);
  const [khachList, setKhachList] = useState([]);
  const [editing, setEditing] = useState(null);
  const [newTT, setNewTT] = useState({
    maTt: "",
    maKt: "",
    thangNam: "",
    tongTien: 0,
    trangThai: false,
    ngayThanhToan: "",
  });

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => {
    axios.get("http://localhost:8080/api/thanh-toan").then((res) => {
      setThanhToanList(res.data);
    });
    axios.get("http://localhost:8080/api/khach-tro").then((res) => {
      setKhachList(res.data);
    });
  }, []);

  const handleAdd = () => {
    axios.post("http://localhost:8080/api/thanh-toan", newTT).then((res) => {
      setThanhToanList([...thanhToanList, res.data]);
      setNewTT({
        maTt: "",
        maKt: "",
        thangNam: "",
        tongTien: 0,
        trangThai: false,
        ngayThanhToan: "",
      });
    });
  };

  const handleUpdate = () => {
    axios
      .put(`http://localhost:8080/api/thanh-toan/${editing.maTt}`, editing)
      .then((res) => {
        const updated = thanhToanList.map((tt) =>
          tt.maTt === editing.maTt ? res.data : tt
        );
        setThanhToanList(updated);
        setEditing(null);
      });
  };

  const handleDelete = (maTt) => {
    if (window.confirm("Bạn có chắc muốn xoá thanh toán này?")) {
      axios.delete(`http://localhost:8080/api/thanh-toan/${maTt}`).then(() => {
        setThanhToanList(thanhToanList.filter((tt) => tt.maTt !== maTt));
      });
    }
  };

  const handleThuTien = (tt) => {
    const updatedTT = {
      ...tt,
      trangThai: true,
      ngayThanhToan: new Date().toISOString().split("T")[0],
    };
    axios
      .put(`http://localhost:8080/api/thanh-toan/${tt.maTt}`, updatedTT)
      .then((res) => {
        const updatedList = thanhToanList.map((item) =>
          item.maTt === tt.maTt ? res.data : item
        );
        setThanhToanList(updatedList);
      });
  };

  const paginatedList = thanhToanList.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const totalPages = Math.ceil(thanhToanList.length / itemsPerPage);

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
            value={newTT.maTt}
            onChange={(e) => setNewTT({ ...newTT, maTt: e.target.value })}
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          />
          <select
            value={newTT.maKt}
            onChange={(e) => setNewTT({ ...newTT, maKt: e.target.value })}
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          >
            <option value="">Chọn khách</option>
            {khachList.map((k) => (
              <option key={k.maKt} value={k.maKt}>
                {k.hoTen}
              </option>
            ))}
          </select>
          <input
            type="month"
            value={newTT.thangNam}
            onChange={(e) => setNewTT({ ...newTT, thangNam: e.target.value })}
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          />
          <input
            type="number"
            placeholder="Tổng tiền"
            value={newTT.tongTien}
            onChange={(e) =>
              setNewTT({ ...newTT, tongTien: parseInt(e.target.value) })
            }
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          />
          <input
            type="date"
            value={newTT.ngayThanhToan}
            onChange={(e) =>
              setNewTT({ ...newTT, ngayThanhToan: e.target.value })
            }
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          />
          <button
            onClick={handleAdd}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2 rounded-md"
          >
            Thêm TT
          </button>
        </div>

        {/* Bảng danh sách */}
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
              {paginatedList.map((t) => (
                <tr key={t.maTt}>
                  <td className="px-4 py-2">{t.maTt}</td>
                  <td className="px-4 py-2">{t.maKt}</td>
                  <td className="px-4 py-2">{t.thangNam}</td>
                  <td className="px-4 py-2">
                    {parseInt(t.tongTien).toLocaleString()} VNĐ
                  </td>
                  <td className="px-4 py-2">{t.trangThai ? "✔️" : "❌"}</td>
                  <td className="px-4 py-2">{t.ngayThanhToan || "-"}</td>
                  <td className="px-4 py-2 text-right space-x-2">
                    {!t.trangThai && (
                      <button
                        onClick={() => handleThuTien(t)}
                        className="text-green-600 hover:underline"
                      >
                        Thu tiền
                      </button>
                    )}
                    <button
                      onClick={() => setEditing(t)}
                      className="text-yellow-600"
                    >
                      Sửa
                    </button>
                    <button
                      onClick={() => handleDelete(t.maTt)}
                      className="text-red-600 ml-2"
                    >
                      Xoá
                    </button>
                  </td>
                </tr>
              ))}
              {paginatedList.length === 0 && (
                <tr>
                  <td colSpan="7" className="text-center py-4 text-gray-500">
                    Không có thanh toán nào.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Form cập nhật */}
        {editing && (
          <div className="mt-6 border-t pt-4">
            <h3 className="font-bold mb-2">Cập nhật thanh toán</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <input
                type="month"
                value={newTT.thangNam}
                onChange={(e) =>
                  setNewTT({ ...newTT, thangNam: e.target.value + "-01" })
                }
              />
              <input
                type="number"
                value={editing.tongTien}
                onChange={(e) =>
                  setEditing({ ...editing, tongTien: +e.target.value })
                }
                className="border px-2 py-1 rounded"
              />
              <input
                type="date"
                value={editing.ngayThanhToan}
                onChange={(e) =>
                  setEditing({ ...editing, ngayThanhToan: e.target.value })
                }
                className="border px-2 py-1 rounded"
              />
              <select
                value={editing.trangThai}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    trangThai: e.target.value === "true",
                  })
                }
                className="border px-2 py-1 rounded"
              >
                <option value="true">Đã thanh toán</option>
                <option value="false">Chưa thanh toán</option>
              </select>
              <button
                onClick={handleUpdate}
                className="col-span-2 md:col-span-4 bg-green-600 text-white px-4 py-2 rounded"
              >
                Lưu cập nhật
              </button>
            </div>
          </div>
        )}

        {/* Phân trang */}
        <div className="mt-4 flex gap-2 justify-center">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`px-3 py-1 border rounded ${
                currentPage === page ? "bg-blue-600 text-white" : ""
              }`}
            >
              {page}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ThanhToan;
