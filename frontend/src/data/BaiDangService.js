import axios from "axios";
import BASE_URL from "../config";
export const fetchAllBaiDang = async () => {
  const response = await axios.get(`${BASE_URL}/api/bai-dang/all-product`);
  return response.data;
};