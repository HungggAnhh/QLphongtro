// src/data/BaiDangService.js
import axios from "axios";
import BASE_URL from "../config";
import { attachAuthInterceptors } from "../utils/auth"; // <-- dùng token Clerk

// Tạo axios instance + gắn interceptor auth
const api = attachAuthInterceptors(
  axios.create({
    baseURL: BASE_URL,
    timeout: 15000,
    headers: { "Content-Type": "application/json" },
  })
);

// Helper: luôn trả về mảng bài đăng (kể cả BE trả {content: []})
const asList = (data) =>
  Array.isArray(data) ? data : Array.isArray(data?.content) ? data.content : [];

// ===== API =====

// Danh sách bài đăng (định dạng cho FE /all-product)
export const fetchAllBaiDang = async () => {
  const { data } = await api.get("/api/bai-dang/all-product");
  return asList(data);
};

// Lấy tất cả bài đăng “raw” (BE trả entity/DTO gốc)
export const fetchRawBaiDang = async () => {
  const { data } = await api.get("/api/bai-dang");
  return data;
};

// Lấy chi tiết 1 bài đăng (định dạng card/detail đã build ở BE)
export const getBaiDangDetail = async (id) => {
  if (!Number.isFinite(+id)) throw new Error("ID không hợp lệ");
  const { data } = await api.get(`/api/bai-dang/${id}`);
  return data;
};

// Xoá 1 bài đăng theo id (yêu cầu admin; cần token Clerk)
export const deleteBaiDang = async (id) => {
  if (!Number.isFinite(+id)) throw new Error("ID không hợp lệ");
  const { data } = await api.delete(`/api/bai-dang/${id}`);
  return data; // ví dụ: { message: "Deleted" }
};

export default api;
