import React, { useState, useEffect } from "react";
import axios from "axios";

const KhachTro = () => {
  const [khachList, setKhachList] = useState([]);
  const [phongList, setPhongList] = useState([]);
  const [chuyenPhongKhach, setChuyenPhongKhach] = useState(null);
  const [newKhach, setNewKhach] = useState({
    maKt: "",
    hoTen: "",
    cccd: "",
    sdt: "",
    gioiTinh: "Nam",
    maPt: "",
  });

  const [editingKhach, setEditingKhach] = useState(null);
  const [filterGT, setFilterGT] = useState("");
  const [sortField, setSortField] = useState("maKt");
  const [sortAsc, setSortAsc] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => {
    axios
      .get("http://localhost:8080/api/khach-tro")
      .then((res) => setKhachList(res.data));
    axios
      .get("http://localhost:8080/api/phong-tro")
      .then((res) => setPhongList(res.data));
  }, []);

  const handleAddKhach = () => {
    if (
      !newKhach.maKt ||
      !newKhach.hoTen ||
      !newKhach.cccd ||
      !newKhach.sdt ||
      !newKhach.maPt
    ) {
      alert("Vui lòng nhập đầy đủ thông tin khách trọ.");
      return;
    }

    axios
      .post("http://localhost:8080/api/khach-tro", newKhach)
      .then((res) => {
        setKhachList([...khachList, res.data]);
        setNewKhach({
          maKt: "",
          hoTen: "",
          cccd: "",
          sdt: "",
          gioiTinh: "Nam",
          maPt: "",
        });
      })
      .catch((err) => {
        alert("Không thể thêm khách trọ.");
        console.error(err);
      });
  };

  const handleUpdateKhach = () => {
    axios
      .put(
        `http://localhost:8080/api/khach-tro/${editingKhach.maKt}`,
        editingKhach
      )
      .then((res) => {
        const updated = khachList.map((k) =>
          k.maKt === editingKhach.maKt ? res.data : k
        );
        setKhachList(updated);
        setEditingKhach(null);
      })
      .catch((err) => {
        alert("Lỗi khi cập nhật khách trọ.");
        console.error(err);
      });
  };

  const handleDeleteKhach = (maKt) => {
    if (window.confirm("Bạn có chắc chắn xoá khách này?")) {
      axios
        .delete(`http://localhost:8080/api/khach-tro/${maKt}`)
        .then(() => {
          setKhachList(khachList.filter((k) => k.maKt !== maKt));
        })
        .catch((err) => {
          alert("Không thể xóa vì khách đang có hợp đồng thuê!");
          console.error(err);
        });
    }
  };

  const filteredList = khachList
    .filter((k) => (filterGT ? k.gioiTinh === filterGT : true))
    .sort((a, b) => {
      const aVal = a[sortField] || "";
      const bVal = b[sortField] || "";
      return sortAsc ? (aVal > bVal ? 1 : -1) : aVal < bVal ? 1 : -1;
    });

  const paginated = filteredList.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );
  const totalPages = Math.ceil(filteredList.length / itemsPerPage);

  const handleChuyenPhong = () => {
    axios
      .put(
        `http://localhost:8080/api/khach-tro/${chuyenPhongKhach.maKt}`,
        chuyenPhongKhach
      )
      .then((res) => {
        const updatedList = khachList.map((k) =>
          k.maKt === chuyenPhongKhach.maKt ? res.data : k
        );
        setKhachList(updatedList);
        setChuyenPhongKhach(null);
      })
      .catch((err) => {
        alert("Không thể chuyển phòng.");
        console.error(err);
      });
  };

  return (
    <section className="w-full min-h-screen bg-gray-100 dark:bg-gray-900 py-10 px-4">
      <div className="max-w-6xl mx-auto bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg">
        <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-6">
          Quản lý Khách trọ
        </h2>

        {/* Form thêm khách */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <input
            type="text"
            placeholder="Mã khách"
            value={newKhach.maKt}
            onChange={(e) => setNewKhach({ ...newKhach, maKt: e.target.value })}
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          />
          <input
            type="text"
            placeholder="Họ tên"
            value={newKhach.hoTen}
            onChange={(e) =>
              setNewKhach({ ...newKhach, hoTen: e.target.value })
            }
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          />
          <input
            type="text"
            placeholder="CCCD"
            value={newKhach.cccd}
            onChange={(e) => setNewKhach({ ...newKhach, cccd: e.target.value })}
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          />
          <input
            type="text"
            placeholder="Số điện thoại"
            value={newKhach.sdt}
            onChange={(e) => setNewKhach({ ...newKhach, sdt: e.target.value })}
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          />
          <select
            value={newKhach.gioiTinh}
            onChange={(e) =>
              setNewKhach({ ...newKhach, gioiTinh: e.target.value })
            }
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          >
            <option value="Nam">Nam</option>
            <option value="Nữ">Nữ</option>
          </select>
          <select
            value={newKhach.maPt}
            onChange={(e) => setNewKhach({ ...newKhach, maPt: e.target.value })}
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          >
            <option value="">Chọn phòng</option>
            {phongList.map((p) => (
              <option key={p.maPt} value={p.maPt}>
                {p.tenPhong || p.maPt}
              </option>
            ))}
          </select>
          <div className="md:col-span-3 text-right">
            <button
              onClick={handleAddKhach}
              className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-md"
            >
              Thêm khách
            </button>
          </div>
        </div>

        {editingKhach && (
          <div className="grid grid-cols-2 md:grid-cols-6 gap-2 mb-4 border-t pt-4">
            <input
              placeholder="Họ tên"
              value={editingKhach.hoTen}
              onChange={(e) =>
                setEditingKhach({ ...editingKhach, hoTen: e.target.value })
              }
              className="border px-2 py-1"
            />
            <input
              placeholder="CCCD"
              value={editingKhach.cccd}
              onChange={(e) =>
                setEditingKhach({ ...editingKhach, cccd: e.target.value })
              }
              className="border px-2 py-1"
            />
            <input
              placeholder="SĐT"
              value={editingKhach.sdt}
              onChange={(e) =>
                setEditingKhach({ ...editingKhach, sdt: e.target.value })
              }
              className="border px-2 py-1"
            />
            <select
              value={editingKhach.gioiTinh}
              onChange={(e) =>
                setEditingKhach({ ...editingKhach, gioiTinh: e.target.value })
              }
              className="border px-2 py-1"
            >
              <option value="Nam">Nam</option>
              <option value="Nữ">Nữ</option>
            </select>
            <select
              value={editingKhach.maPt}
              onChange={(e) =>
                setEditingKhach({ ...editingKhach, maPt: e.target.value })
              }
              className="border px-2 py-1"
            >
              {phongList.map((p) => (
                <option key={p.maPt} value={p.maPt}>
                  {p.tenPhong || p.maPt}
                </option>
              ))}
            </select>
            <div className="flex gap-2">
              <button
                onClick={handleUpdateKhach}
                className="bg-green-600 text-white px-3 py-1 rounded"
              >
                Cập nhật
              </button>
              <button
                onClick={() => setEditingKhach(null)}
                className="bg-gray-400 text-white px-3 py-1 rounded"
              >
                Huỷ
              </button>
            </div>
          </div>
        )}

        {chuyenPhongKhach && (
          <div className="mt-4 p-4 border-t">
            <h4 className="font-semibold mb-2">
              Chuyển phòng cho: {chuyenPhongKhach.hoTen} (
              {chuyenPhongKhach.maKt})
            </h4>
            <select
              value={chuyenPhongKhach.maPt}
              onChange={(e) =>
                setChuyenPhongKhach({
                  ...chuyenPhongKhach,
                  maPt: e.target.value,
                })
              }
              className="border px-2 py-1 mr-2"
            >
              {phongList
                .filter((p) => p.maPt !== chuyenPhongKhach.maPt)
                .map((p) => (
                  <option key={p.maPt} value={p.maPt}>
                    {p.tenPhong || p.maPt}
                  </option>
                ))}
            </select>
            <button
              className="bg-blue-600 text-white px-4 py-1 rounded mr-2"
              onClick={handleChuyenPhong}
            >
              Xác nhận
            </button>
            <button
              className="bg-gray-400 text-white px-4 py-1 rounded"
              onClick={() => setChuyenPhongKhach(null)}
            >
              Huỷ
            </button>
          </div>
        )}

        {/* Bộ lọc + sắp xếp */}
        <div className="mb-4">
          <select
            value={filterGT}
            onChange={(e) => setFilterGT(e.target.value)}
            className="border px-2 py-1 mr-2"
          >
            <option value="">Lọc giới tính</option>
            <option value="Nam">Nam</option>
            <option value="Nữ">Nữ</option>
          </select>
          <select
            value={sortField}
            onChange={(e) => setSortField(e.target.value)}
            className="border px-2 py-1 mr-2"
          >
            <option value="maKt">Sắp xếp theo mã</option>
            <option value="gioiTinh">Sắp xếp theo giới tính</option>
          </select>
          <button
            onClick={() => setSortAsc(!sortAsc)}
            className="border px-3 py-1"
          >
            {sortAsc ? "⬆️" : "⬇️"}
          </button>
        </div>

        {/* Bảng danh sách khách */}
        <div className="overflow-x-auto bg-white dark:bg-gray-800 rounded-lg shadow">
          <table className="min-w-full text-base">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr className="text-left text-gray-600 dark:text-gray-300">
                <th className="py-2 px-4">Mã</th>
                <th className="py-2 px-4">Họ tên</th>
                <th className="py-2 px-4">Giới tính</th>
                <th className="py-2 px-4">CCCD</th>
                <th className="py-2 px-4">SĐT</th>
                <th className="py-2 px-4">Phòng</th>
                <th className="py-2 px-4 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {khachList.length === 0 ? (
                <tr>
                  <td
                    colSpan="7"
                    className="text-center py-4 text-gray-500 dark:text-gray-400"
                  >
                    Chưa có khách nào.
                  </td>
                </tr>
              ) : (
                paginated.map((khach) => (
                  <tr key={khach.maKt}>
                    <td className="px-4 py-2">{khach.maKt}</td>
                    <td className="px-4 py-2">{khach.hoTen}</td>
                    <td className="px-4 py-2">{khach.gioiTinh}</td>
                    <td className="px-4 py-2">{khach.cccd}</td>
                    <td className="px-4 py-2">{khach.sdt}</td>
                    <td className="px-4 py-2">
                      {phongList.find((p) => p.maPt === khach.maPt)?.tenPhong ||
                        khach.maPt}
                    </td>
                    <td className="px-4 py-2 text-right">
                      <button
                        onClick={() => setEditingKhach(khach)}
                        className="text-yellow-600 mr-2"
                      >
                        Sửa
                      </button>
                      <button
                        onClick={() => handleDeleteKhach(khach.maKt)}
                        className="text-red-600 mr-2"
                      >
                        Xoá
                      </button>
                      <button
                        onClick={() => setChuyenPhongKhach(khach)}
                        className="text-indigo-600"
                      >
                        Chuyển phòng
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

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
    </section>
  );
};

export default KhachTro;
