import { createContext, useEffect, useState } from "react";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Các state chính từ hệ thống phòng trọ
  const [phongTro, setPhongTro] = useState([]);
  const [khachTro, setKhachTro] = useState([]);
  const [thanhToan, setThanhToan] = useState([]);

  // Giữ lại các phần từ giao diện trước đó (nếu còn dùng)
  const [tasks, setTasks] = useState([]);
  const [inventory, setInventory] = useState([]);
  const [schedule, setSchedule] = useState([]);

  // Lấy dữ liệu từ localStorage khi bắt đầu
  useEffect(() => {
    const safeParse = (key, defaultValue = []) => {
      try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : defaultValue;
      } catch (error) {
        console.error(`Error parsing ${key} from localStorage:`, error);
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

  // Cập nhật localStorage khi dữ liệu thay đổi
  useEffect(() => {
    localStorage.setItem("phongTro", JSON.stringify(phongTro));
  }, [phongTro]);

  useEffect(() => {
    localStorage.setItem("khachTro", JSON.stringify(khachTro));
  }, [khachTro]);

  useEffect(() => {
    localStorage.setItem("thanhToan", JSON.stringify(thanhToan));
  }, [thanhToan]);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem("inventory", JSON.stringify(inventory));
  }, [inventory]);

  useEffect(() => {
    localStorage.setItem("schedule", JSON.stringify(schedule));
  }, [schedule]);

  return (
    <AppContext.Provider
      value={{
        phongTro,
        setPhongTro,
        khachTro,
        setKhachTro,
        thanhToan,
        setThanhToan,
        tasks,
        setTasks,
        inventory,
        setInventory,
        schedule,
        setSchedule,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
