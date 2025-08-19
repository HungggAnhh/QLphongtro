import { createContext, useEffect, useState } from "react";
import api from "../utils/axiosInstance"; // ✅ thay axios bằng api

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [phongTro, setPhongTro] = useState([]);
  const [khachTro, setKhachTro] = useState([]);
  const [thanhToan, setThanhToan] = useState([]);

  const [tasks, setTasks] = useState([]);
  const [inventory, setInventory] = useState([]);
  const [schedule, setSchedule] = useState([]);

  // 📌 Safe parse localStorage
  useEffect(() => {
    const safeParse = (key, defaultValue = []) => {
      try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : defaultValue;
      } catch (error) {
        console.error(`Error parsing ${key}:`, error);
        return defaultValue;
      }
    };

    setPhongTro(safeParse("phongTro"));
    setKhachTro(safeParse("khachTro"));
    setThanhToan(safeParse("thanhToan"));
    setTasks(safeParse("tasks"));
    setInventory(safeParse("inventory"));
    setSchedule(safeParse("schedule"));
  }, []);

  // 🟢 Fetch Khách trọ
  useEffect(() => {
    api.get("/api/khach-tro")
      .then((res) => {
        console.log("API /khach-tro:", res.data);

        let data = [];
        if (Array.isArray(res.data)) data = res.data;
        else if (res.data.content) data = res.data.content;

        const mappedData = data.map((k) => ({
          maKt: k.maKt || k.ma_kt,
          hoTen: k.hoTen || k.ho_ten,
          soDienThoai: k.soDienThoai || k.so_dien_thoai,
        }));

        setKhachTro(mappedData);
        localStorage.setItem("khachTro", JSON.stringify(mappedData));
      })
      .catch((err) => console.error("❌ Lỗi khi load khách trọ:", err));
  }, []);

  // 🟢 Fetch Phòng trọ
  useEffect(() => {
    api.get("/api/phong-tro")
      .then((res) => {
        console.log("API /phong-tro:", res.data);

        let data = [];
        if (Array.isArray(res.data)) data = res.data;
        else if (res.data.content) data = res.data.content;

        const mappedData = data.map((p) => ({
          maPt: p.maPt || p.ma_pt,
          maKhu: p.maKhu || p.ma_khu,
          tenPhong: p.tenPhong || p.ten_phong,
          slToiDa: p.slToiDa || p.sl_toi_da,
          soLuongHienTai: p.soLuongHienTai || p.so_luong_hien_tai,
          trangThai: p.trangThai,
        }));

        setPhongTro(mappedData);
        localStorage.setItem("phongTro", JSON.stringify(mappedData));
      })
      .catch((err) => console.error("❌ Lỗi khi load phòng trọ:", err));
  }, []);

  // 🔄 Đồng bộ state -> localStorage
  useEffect(() => localStorage.setItem("phongTro", JSON.stringify(phongTro)), [phongTro]);
  useEffect(() => localStorage.setItem("khachTro", JSON.stringify(khachTro)), [khachTro]);
  useEffect(() => localStorage.setItem("thanhToan", JSON.stringify(thanhToan)), [thanhToan]);
  useEffect(() => localStorage.setItem("tasks", JSON.stringify(tasks)), [tasks]);
  useEffect(() => localStorage.setItem("inventory", JSON.stringify(inventory)), [inventory]);
  useEffect(() => localStorage.setItem("schedule", JSON.stringify(schedule)), [schedule]);

  return (
    <AppContext.Provider
      value={{
        phongTro, setPhongTro,
        khachTro, setKhachTro,
        thanhToan, setThanhToan,
        tasks, setTasks,
        inventory, setInventory,
        schedule, setSchedule,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export default AppContext;
