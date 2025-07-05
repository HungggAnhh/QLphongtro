import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";
import axios from "axios";
const PhongTro = () => {
  const { phongTro, setPhongTro } = useContext(AppContext);
  const [editingPhong, setEditingPhong] = useState(null);
  const [newPhong, setNewPhong] = useState({
    maPt: "",
    maKhu: "",
    tenPhong: "",
    slToiDa: 1,
  });

  const [khuList, setKhuList] = useState([]);
  useEffect(() => {
    axios
      .get("http://localhost:8080/api/khu")
      .then((res) => setKhuList(res.data))
      .catch((err) => console.error(err));
  }, []);

  const handleAddPhong = () => {
    if (!newPhong.maPt || !newPhong.maKhu || !newPhong.tenPhong) {
      alert("Vui lòng nhập đầy đủ Mã phòng, Tên phòng và chọn Khu.");
      return;
    }

    const data = {
      maPt: newPhong.maPt,
      maKhu: newPhong.maKhu,
      tenPhong: newPhong.tenPhong,
      slToiDa: newPhong.slToiDa,
      trangThai: true,
      trangThaiThue: false,
      soLuongHienTai: 0,
    };

    axios
      .post("http://localhost:8080/api/phong-tro", data)
      .then((res) => {
        setPhongTro([...phongTro, res.data]);
        setNewPhong({ maPt: "", maKhu: "", tenPhong: "", slToiDa: 1 });
      })
      .catch((err) => console.error(err));
  };

  const deletePhong = (maPt) => {
    if (confirm(`Xoá phòng ${maPt}?`)) {
      setPhongTro(phongTro.filter((p) => p.maPt !== maPt));
    }
  };

  return (
    <section className="w-full min-h-screen bg-gray-100 dark:bg-gray-900 py-10 px-4">
      <div className="max-w-5xl mx-auto bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg">
        <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-6">
          Quản lý Phòng trọ
        </h2>

        {/* Form thêm phòng */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          {/* Mã phòng */}
          <input
            type="text"
            placeholder="Mã phòng"
            value={newPhong.maPt}
            onChange={(e) => setNewPhong({ ...newPhong, maPt: e.target.value })}
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          />

          {/* Dropdown khu */}
          <select
            value={newPhong.maKhu}
            onChange={(e) =>
              setNewPhong({ ...newPhong, maKhu: e.target.value })
            }
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          >
            <option value="">-- Chọn khu --</option>
            {khuList.map((khu) => (
              <option key={khu.maKhu} value={khu.maKhu}>
                {khu.tenKhu}
              </option>
            ))}
          </select>

          {/* Tên phòng */}
          <input
            type="text"
            placeholder="Tên phòng"
            value={newPhong.tenPhong}
            onChange={(e) =>
              setNewPhong({ ...newPhong, tenPhong: e.target.value })
            }
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          />

          {/* Sức chứa */}
          <input
            type="number"
            min={1}
            placeholder="Sức chứa"
            value={newPhong.slToiDa}
            onChange={(e) =>
              setNewPhong({ ...newPhong, slToiDa: parseInt(e.target.value) })
            }
            className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
          />

          <button
            onClick={handleAddPhong}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2 rounded-md"
          >
            Thêm phòng
          </button>
        </div>

        {/* Bảng danh sách phòng */}
        <div className="overflow-x-auto bg-white dark:bg-gray-800 rounded-lg shadow">
          <table className="min-w-full text-base">
            <thead className="bg-gray-50 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
              <tr>
                <th className="py-2 px-4 text-left">Mã phòng</th>
                <th className="py-2 px-4 text-left">Tên khu</th>
                <th className="py-2 px-4 text-left">Sức chứa</th>
                <th className="py-2 px-4 text-left">Số người</th>
                <th className="py-2 px-4 text-left">Trạng thái</th>
                <th className="py-2 px-4 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {phongTro.length === 0 ? (
                <tr>
                  <td
                    colSpan="6"
                    className="text-center py-4 text-gray-500 dark:text-gray-400"
                  >
                    Chưa có phòng nào.
                  </td>
                </tr>
              ) : (
                phongTro.map((phong) => (
                  <tr key={phong.maPt}>
                    <td className="px-4 py-2">{phong.maPt}</td>
                    <td className="px-4 py-2">{phong.maKhu}</td>
                    <td className="px-4 py-2">{phong.slToiDa}</td>
                    <td className="px-4 py-2">{phong.soLuongHienTai}</td>
                    <td className="px-4 py-2">
                      {phong.trangThaiThue ? (
                        <span className="text-red-500 font-semibold">
                          Đã thuê
                        </span>
                      ) : (
                        <span className="text-green-600 font-semibold">
                          Trống
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-2 text-right">
                      <button
                        onClick={() => deletePhong(phong.maPt)}
                        className="text-red-600 hover:underline"
                      >
                        <i className="fas fa-trash-alt"></i> Xoá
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

export default PhongTro;
