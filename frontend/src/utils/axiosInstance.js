// src/utils/axiosInstance.js
import axios from "axios";
import BASE_URL from "../config";
import { attachAuthInterceptors } from "./auth";

const api = axios.create({
  baseURL: BASE_URL,
  headers: { "Content-Type": "application/json" }
});

// Tự động chèn Bearer token của Clerk (nếu có)
attachAuthInterceptors(api);

export default api;
