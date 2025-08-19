import axios from "axios";
import BASE_URL from "../config"; // BASE_URL = "https://xxx.ngrok-free.app"

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "ngrok-skip-browser-warning": "true", // ✅ bỏ qua trang warning của ngrok
    "Content-Type": "application/json"
  }
});

export default api;
