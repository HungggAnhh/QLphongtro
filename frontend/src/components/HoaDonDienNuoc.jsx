import React, { useState, useEffect } from "react";
import axios from "axios";

const HoaDonDienNuoc = () => {
  const [phongList, setPhongList] = useState([]);
  const [hoaDonList, setHoaDonList] = useState([]);
  const [editingBill, setEditingBill] = useState(null);

  const [newBill, setNewBill] = useState({
    maPt: "",
    thang: "",
    chiSoDienCu: 0,
    chiSoDienMoi: 0,
    chiSoNuocCu: 0,
    chiSoNuocMoi: 0,
  });

  const [donGiaDien, setDonGiaDien] = useState(3000);
  const [donGiaNuoc, setDonGiaNuoc] = useState(10000);
  const [filterThang, setFilterThang] = useState("");
  const [filterPhong, setFilterPhong] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => {
    axios
      .get("http://localhost:8080/api/phong-tro")
      .then((res) => setPhongList(res.data));
    axios
      .get("http://localhost:8080/api/hoa-don-dien-nuoc")
      .then((res) => setHoaDonList(res.data));
  }, []);

  const tinhTien = (bill) => {
    const dien = (bill.chiSoDienMoi - bill.chiSoDienCu) * donGiaDien;
    const nuoc = (bill.chiSoNuocMoi - bill.chiSoNuocCu) * donGiaNuoc;
    return dien + nuoc;
  };

  const handleAdd = () => {
    const hoaDonMoi = {
      ...newBill,
      tongTien: tinhTien(newBill),
    };

    axios
      .post("http://localhost:8080/api/hoa-don-dien-nuoc", hoaDonMoi)
      .then((res) => {
        setHoaDonList([...hoaDonList, res.data]);
        setNewBill({
          maPt: "",
          thang: "",
          chiSoDienCu: 0,
          chiSoDienMoi: 0,
          chiSoNuocCu: 0,
          chiSoNuocMoi: 0,
        });
      });
  };

  const handleUpdate = () => {
    const updated = {
      ...editingBill,
      tongTien: tinhTien(editingBill),
    };

    axios
      .put(
        `http://localhost:8080/api/hoa-don-dien-nuoc/${editingBill.id}`,
        updated
      )
      .then((res) => {
        const updatedList = hoaDonList.map((hd) =>
          hd.id === editingBill.id ? res.data : hd
        );
        setHoaDonList(updatedList);
        setEditingBill(null);
      })
      .catch((err) => {
        alert("Lỗi khi cập nhật hóa đơn");
        console.error(err);
      });
  };

  const handleDelete = (id) => {
    if (window.confirm("Bạn có chắc chắn muốn xoá hóa đơn này?")) {
      axios
        .delete(`http://localhost:8080/api/hoa-don-dien-nuoc/${id}`)
        .then(() => {
          setHoaDonList(hoaDonList.filter((hd) => hd.id !== id));
        })
        .catch((err) => {
          alert("Không thể xoá hóa đơn.");
          console.error(err);
        });
    }
  };

  const filteredList = hoaDonList.filter(
    (hd) =>
      (filterThang === "" || hd.thang === filterThang) &&
      (filterPhong === "" || hd.maPt === filterPhong)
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
          Hóa đơn Điện - Nước
        </h2>

        {/* Form thêm mới */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4 mb-6">
          <select
            value={newBill.maPt}
            onChange={(e) => setNewBill({ ...newBill, maPt: e.target.value })}
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          >
            <option value="">Chọn phòng</option>
            {phongList.map((p) => (
              <option key={p.maPt} value={p.maPt}>
                {p.maPt}
              </option>
            ))}
          </select>
          <input
            type="month"
            value={newBill.thang}
            onChange={(e) => setNewBill({ ...newBill, thang: e.target.value })}
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          />
          <input
            type="number"
            placeholder="Điện cũ"
            value={newBill.chiSoDienCu}
            onChange={(e) =>
              setNewBill({ ...newBill, chiSoDienCu: +e.target.value })
            }
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          />
          <input
            type="number"
            placeholder="Điện mới"
            value={newBill.chiSoDienMoi}
            onChange={(e) =>
              setNewBill({ ...newBill, chiSoDienMoi: +e.target.value })
            }
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          />
          <input
            type="number"
            placeholder="Nước cũ"
            value={newBill.chiSoNuocCu}
            onChange={(e) =>
              setNewBill({ ...newBill, chiSoNuocCu: +e.target.value })
            }
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          />
          <input
            type="number"
            placeholder="Nước mới"
            value={newBill.chiSoNuocMoi}
            onChange={(e) =>
              setNewBill({ ...newBill, chiSoNuocMoi: +e.target.value })
            }
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          />
        </div>
        <div className="text-right mb-6">
          <button
            onClick={handleAdd}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-md"
          >
            Thêm hóa đơn
          </button>
        </div>

        {/* Form sửa hóa đơn */}
        {editingBill && (
          <div className="grid grid-cols-1 md:grid-cols-6 gap-4 mb-6 border-t pt-4">
            <input
              type="month"
              value={editingBill.thang}
              onChange={(e) =>
                setEditingBill({ ...editingBill, thang: e.target.value })
              }
              className="px-4 py-2 border rounded-md"
            />
            <input
              type="number"
              value={editingBill.chiSoDienCu}
              onChange={(e) =>
                setEditingBill({ ...editingBill, chiSoDienCu: +e.target.value })
              }
              className="px-4 py-2 border rounded-md"
            />
            <input
              type="number"
              value={editingBill.chiSoDienMoi}
              onChange={(e) =>
                setEditingBill({
                  ...editingBill,
                  chiSoDienMoi: +e.target.value,
                })
              }
              className="px-4 py-2 border rounded-md"
            />
            <input
              type="number"
              value={editingBill.chiSoNuocCu}
              onChange={(e) =>
                setEditingBill({ ...editingBill, chiSoNuocCu: +e.target.value })
              }
              className="px-4 py-2 border rounded-md"
            />
            <input
              type="number"
              value={editingBill.chiSoNuocMoi}
              onChange={(e) =>
                setEditingBill({
                  ...editingBill,
                  chiSoNuocMoi: +e.target.value,
                })
              }
              className="px-4 py-2 border rounded-md"
            />
            <button
              onClick={handleUpdate}
              className="bg-green-600 text-white px-4 py-2 rounded"
            >
              Lưu
            </button>
          </div>
        )}

        {/* Lọc */}
        <div className="mb-4 flex flex-wrap gap-4 items-center">
          <select
            value={filterPhong}
            onChange={(e) => setFilterPhong(e.target.value)}
            className="px-3 py-1 border rounded-md"
          >
            <option value="">-- Tất cả phòng --</option>
            {phongList.map((p) => (
              <option key={p.maPt} value={p.maPt}>
                {p.maPt}
              </option>
            ))}
          </select>
          <input
            type="month"
            value={filterThang}
            onChange={(e) => setFilterThang(e.target.value)}
            className="px-3 py-1 border rounded-md"
          />
        </div>

        {/* Bảng hóa đơn */}
        <div className="overflow-x-auto">
          <table className="min-w-full text-base">
            <thead className="bg-gray-50 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
              <tr>
                <th className="px-4 py-2 text-left">Phòng</th>
                <th className="px-4 py-2 text-left">Tháng</th>
                <th className="px-4 py-2 text-left">Điện tiêu thụ</th>
                <th className="px-4 py-2 text-left">Nước tiêu thụ</th>
                <th className="px-4 py-2 text-left">Tổng tiền</th>
                <th className="px-4 py-2 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {paginated.length === 0 ? (
                <tr>
                  <td
                    colSpan="6"
                    className="text-center py-4 text-gray-500 dark:text-gray-400"
                  >
                    Chưa có hóa đơn nào.
                  </td>
                </tr>
              ) : (
                paginated.map((hd) => (
                  <tr key={hd.id}>
                    <td className="px-4 py-2">{hd.maPt}</td>
                    <td className="px-4 py-2">{hd.thang}</td>
                    <td className="px-4 py-2">{hd.dienTieuThu} kWh</td>
                    <td className="px-4 py-2">{hd.nuocTieuThu} m³</td>
                    <td className="px-4 py-2">
                      {hd.tongTien.toLocaleString()} VNĐ
                    </td>
                    <td className="px-4 py-2 text-right">
                      <button
                        className="text-yellow-600 mr-2"
                        onClick={() => setEditingBill(hd)}
                      >
                        Sửa
                      </button>
                      <button
                        className="text-red-600"
                        onClick={() => handleDelete(hd.id)}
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

        {/* Phân trang */}
        <div className="mt-4 flex justify-center gap-2">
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

export default HoaDonDienNuoc;
