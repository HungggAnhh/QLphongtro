import React, { useState, useEffect } from "react";
import { AppContext } from "../context/AppContext";
import axios from "axios";

const HopDongThue = () => {
  const [hopDongList, setHopDongList] = useState([]);
  const [khachList, setKhachList] = useState([]);
  const [editing, setEditing] = useState(null);
  const [newHopDong, setNewHopDong] = useState({
    maHdt: "",
    maKt: "",
    ngayLap: "",
    tienCoc: 0,
    daTraCoc: false,
    trangThai: true,
  });

  const [filterTrangThai, setFilterTrangThai] = useState("");
  const [sortField, setSortField] = useState("maHdt");
  const [sortAsc, setSortAsc] = useState(true);

  useEffect(() => {
    axios.get("http://localhost:8080/api/hop-dong-thue").then((res) => {
      setHopDongList(res.data);
    });
    axios.get("http://localhost:8080/api/khach-tro").then((res) => {
      setKhachList(res.data);
    });
  }, []);
  ///xu ly handle ---------------------------------------------------
  const handleAdd = () => {
    axios
      .post("http://localhost:8080/api/hop-dong-thue", newHopDong)
      .then((res) => {
        setHopDongList([...hopDongList, res.data]);
        setNewHopDong({
          maHdt: "",
          maKt: "",
          ngayLap: "",
          tienCoc: 0,
          daTraCoc: false,
          trangThai: true,
        });
      });
  };

  const handleUpdate = () => {
    axios
      .put(`http://localhost:8080/api/hop-dong-thue/${editing.maHdt}`, editing)
      .then((res) => {
        const updatedList = hopDongList.map((hd) =>
          hd.maHdt === editing.maHdt ? res.data : hd
        );
        setHopDongList(updatedList);
        setEditing(null);
      });
  };

  const handleDelete = (maHdt) => {
    if (confirm("Xác nhận xoá hợp đồng?")) {
      axios
        .delete(`http://localhost:8080/api/hop-dong-thue/${maHdt}`)
        .then(() => {
          setHopDongList(hopDongList.filter((hd) => hd.maHdt !== maHdt));
        });
    }
  };

  const filteredList = hopDongList
    .filter((hd) =>
      filterTrangThai === ""
        ? true
        : hd.trangThai === (filterTrangThai === "true")
    )
    .sort((a, b) => {
      const aVal = a[sortField];
      const bVal = b[sortField];
      return sortAsc ? (aVal > bVal ? 1 : -1) : aVal < bVal ? 1 : -1;
    });

  //------------------------------------------------------------------

  return (
    <section className="w-full min-h-screen bg-gray-100 dark:bg-gray-900 py-10 px-4">
      <div className="max-w-5xl mx-auto bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg">
        <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-8">
          Quản lý Hợp đồng thuê
        </h2>

        {/* Form thêm hợp đồng */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
          <input
            type="text"
            placeholder="Mã HĐ"
            value={newHopDong.maHdt}
            onChange={(e) =>
              setNewHopDong({ ...newHopDong, maHdt: e.target.value })
            }
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          />
          <select
            value={newHopDong.maKt}
            onChange={(e) =>
              setNewHopDong({ ...newHopDong, maKt: e.target.value })
            }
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
            type="date"
            value={newHopDong.ngayLap}
            onChange={(e) =>
              setNewHopDong({ ...newHopDong, ngayLap: e.target.value })
            }
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          />
          <input
            type="number"
            placeholder="Tiền cọc"
            value={newHopDong.tienCoc}
            onChange={(e) =>
              setNewHopDong({ ...newHopDong, tienCoc: +e.target.value })
            }
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          />

          <select
            value={newHopDong.daTraCoc}
            onChange={(e) =>
              setNewHopDong({
                ...newHopDong,
                daTraCoc: e.target.value === "true",
              })
            }
            className="border p-2"
          >
            <option value="false">Chưa trả cọc</option>
            <option value="true">Đã trả cọc</option>
          </select>
          <select
            value={newHopDong.trangThai}
            onChange={(e) =>
              setNewHopDong({
                ...newHopDong,
                trangThai: e.target.value === "true",
              })
            }
            className="border p-2"
          >
            <option value="true">Còn hiệu lực</option>
            <option value="false">Hết hiệu lực</option>
          </select>
          <select
            value={filterTrangThai}
            onChange={(e) => setFilterTrangThai(e.target.value)}
            className="border px-2 py-1 mr-2"
          >
            <option value="">Lọc trạng thái</option>
            <option value="true">Đang hiệu lực</option>
            <option value="false">Đã kết thúc</option>
          </select>

          <button
            onClick={handleAdd}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-md px-4 py-2"
          >
            Tạo HĐ
          </button>
        </div>

        {/* Danh sách hợp đồng */}
        <div className="overflow-x-auto">
          <table className="w-full text-base table-auto">
            <thead>
              <tr className="text-gray-600 dark:text-gray-300 text-left border-b">
                <th className="py-2">Mã HĐ</th>
                <th>Khách</th>
                <th>Ngày lập</th>
                <th>Tiền cọc</th>
                <th>Trạng thái</th>
                <th>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {filteredList.map((hd) => (
                <tr key={hd.maHdt} className="border-t dark:border-gray-700">
                  <td className="py-2">{hd.maHdt}</td>
                  <td>{hd.maKt}</td>
                  <td>{hd.ngayLap}</td>
                  <td>{parseFloat(hd.tienCoc).toLocaleString()} VNĐ</td>
                  <td>{hd.daTraCoc ? "✔️" : "❌"}</td>
                  <td>{hd.trangThai ? "Hiệu lực" : "Hết hạn"}</td>
                  <td>
                    <button
                      onClick={() => setEditing(hd)}
                      className="text-yellow-600 mr-2"
                    >
                      Sửa
                    </button>
                    <button
                      onClick={() => handleDelete(hd.maHdt)}
                      className="text-red-600"
                    >
                      Xoá
                    </button>
                  </td>
                </tr>
              ))}
              {hopDongList.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center text-gray-500 py-4">
                    Chưa có hợp đồng nào.
                  </td>
                </tr>
              )}

              {editing && (
                <div className="mt-6 border-t pt-4">
                  <h3 className="text-lg font-semibold mb-2">
                    Cập nhật hợp đồng
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <input
                      type="date"
                      value={editing.ngayLap.split("T")[0]}
                      onChange={(e) =>
                        setEditing({ ...editing, ngayLap: e.target.value })
                      }
                      className="border p-2"
                    />
                    <input
                      type="number"
                      value={editing.tienCoc}
                      onChange={(e) =>
                        setEditing({ ...editing, tienCoc: +e.target.value })
                      }
                      className="border p-2"
                    />
                    <select
                      value={editing.daTraCoc}
                      onChange={(e) =>
                        setEditing({
                          ...editing,
                          daTraCoc: e.target.value === "true",
                        })
                      }
                      className="border p-2"
                    >
                      <option value="false">Chưa trả cọc</option>
                      <option value="true">Đã trả cọc</option>
                    </select>
                    <select
                      value={editing.trangThai}
                      onChange={(e) =>
                        setEditing({
                          ...editing,
                          trangThai: e.target.value === "true",
                        })
                      }
                      className="border p-2"
                    >
                      <option value="true">Còn hiệu lực</option>
                      <option value="false">Hết hiệu lực</option>
                    </select>
                    <div className="col-span-2 md:col-span-3 text-right">
                      <button
                        onClick={handleUpdate}
                        className="px-4 py-2 bg-green-600 text-white rounded"
                      >
                        Lưu cập nhật
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default HopDongThue;
