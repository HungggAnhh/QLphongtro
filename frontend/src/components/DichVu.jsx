import React, { useState, useEffect } from "react";
import axios from "axios";

const DichVu = () => {
  const [dichVuList, setDichVuList] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const [newDichVu, setNewDichVu] = useState({
    maDv: "",
    tenDv: "",
    donGia: 0,
    donViTinh: "",
  });

  const [editing, setEditing] = useState(null);
  const [filterDonVi, setFilterDonVi] = useState("");
  const [sortField, setSortField] = useState("tenDv");
  const [sortAsc, setSortAsc] = useState(true);

  useEffect(() => {
    axios.get("http://localhost:8080/api/dich-vu").then((res) => {
      setDichVuList(res.data);
    });
  }, []);

  const handleAdd = () => {
    axios.post("http://localhost:8080/api/dich-vu", newDichVu).then((res) => {
      setDichVuList([...dichVuList, res.data]);
      setNewDichVu({ maDv: "", tenDv: "", donGia: 0, donViTinh: "" });
    });
  };

  const handleUpdate = () => {
    axios
      .put(`http://localhost:8080/api/dich-vu/${editing.maDv}`, editing)
      .then((res) => {
        const updated = dichVuList.map((dv) =>
          dv.maDv === editing.maDv ? res.data : dv
        );
        setDichVuList(updated);
        setEditing(null);
      });
  };

  const handleDelete = (maDv) => {
    if (window.confirm("Xoá dịch vụ này?")) {
      axios
        .delete(`http://localhost:8080/api/dich-vu/${maDv}`)
        .then(() => {
          setDichVuList(dichVuList.filter((dv) => dv.maDv !== maDv));
        })
        .catch((error) => {
          alert(error.response.data);
        });
    }
  };

  const filteredList = dichVuList
    .filter((dv) =>
      filterDonVi === "" ? true : dv.donViTinh.includes(filterDonVi)
    )
    .sort((a, b) => {
      const aVal = a[sortField];
      const bVal = b[sortField];
      return sortAsc ? (aVal > bVal ? 1 : -1) : aVal < bVal ? 1 : -1;
    });

  const paginatedList = filteredList.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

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
            value={newDichVu.maDv}
            onChange={(e) =>
              setNewDichVu({ ...newDichVu, maDv: e.target.value })
            }
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          />
          <input
            placeholder="Tên DV"
            value={newDichVu.tenDv}
            onChange={(e) =>
              setNewDichVu({ ...newDichVu, tenDv: e.target.value })
            }
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          />
          <input
            type="number"
            placeholder="Giá"
            value={newDichVu.donGia}
            onChange={(e) =>
              setNewDichVu({ ...newDichVu, donGia: +e.target.value })
            }
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          />
          <input
            placeholder="Đơn vị"
            value={newDichVu.donViTinh}
            onChange={(e) =>
              setNewDichVu({ ...newDichVu, donViTinh: e.target.value })
            }
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          />
        </div>

        <div className="text-right mb-6">
          <button
            onClick={handleAdd}
            className="bg-green-600 hover:bg-green-700 text-white font-semibold px-5 py-2 rounded-md mr-2"
          >
            Thêm dịch vụ
          </button>

          <input
            placeholder="Lọc đơn vị tính"
            value={filterDonVi}
            onChange={(e) => setFilterDonVi(e.target.value)}
            className="border px-3 py-1 rounded mr-2"
          />
          <select
            value={sortField}
            onChange={(e) => setSortField(e.target.value)}
            className="border px-3 py-1 rounded mr-2"
          >
            <option value="tenDv">Sắp xếp theo Tên</option>
            <option value="donGia">Sắp xếp theo Giá</option>
          </select>
          <button
            onClick={() => setSortAsc(!sortAsc)}
            className="border px-3 py-1 rounded"
          >
            {sortAsc ? "⬆️" : "⬇️"}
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
              {paginatedList.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center py-4 text-gray-500">
                    Chưa có dịch vụ nào.
                  </td>
                </tr>
              ) : (
                paginatedList.map((dv) => (
                  <tr key={dv.maDv}>
                    <td className="px-4 py-2">{dv.maDv}</td>
                    <td className="px-4 py-2">
                      {editing?.maDv === dv.maDv ? (
                        <input
                          value={editing.tenDv}
                          onChange={(e) =>
                            setEditing({ ...editing, tenDv: e.target.value })
                          }
                          className="border px-2 py-1 rounded"
                        />
                      ) : (
                        dv.tenDv
                      )}
                    </td>
                    <td className="px-4 py-2">
                      {editing?.maDv === dv.maDv ? (
                        <input
                          type="number"
                          value={editing.donGia}
                          onChange={(e) =>
                            setEditing({
                              ...editing,
                              donGia: +e.target.value,
                            })
                          }
                          className="border px-2 py-1 rounded"
                        />
                      ) : (
                        `${dv.donGia.toLocaleString()} VNĐ`
                      )}
                    </td>
                    <td className="px-4 py-2">
                      {editing?.maDv === dv.maDv ? (
                        <input
                          value={editing.donViTinh}
                          onChange={(e) =>
                            setEditing({
                              ...editing,
                              donViTinh: e.target.value,
                            })
                          }
                          className="border px-2 py-1 rounded"
                        />
                      ) : (
                        dv.donViTinh
                      )}
                    </td>
                    <td className="px-4 py-2 text-right">
                      {editing?.maDv === dv.maDv ? (
                        <button
                          onClick={handleUpdate}
                          className="text-green-600 mr-2"
                        >
                          Lưu
                        </button>
                      ) : (
                        <button
                          onClick={() => setEditing(dv)}
                          className="text-yellow-600 mr-2"
                        >
                          Sửa
                        </button>
                      )}
                      <button
                        onClick={() => handleDelete(dv.maDv)}
                        className="text-red-600"
                      >
                        Xoá
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>

          <div className="mt-4 flex justify-center gap-2">
            {Array.from(
              { length: Math.ceil(filteredList.length / itemsPerPage) },
              (_, i) => (
                <button
                  key={i + 1}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`px-3 py-1 border rounded ${
                    currentPage === i + 1 ? "bg-blue-500 text-white" : ""
                  }`}
                >
                  {i + 1}
                </button>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DichVu;
