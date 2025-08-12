import axios from "axios";

export const fetchAllBaiDang = async () => {
  const response = await axios.get("http://localhost:8080/api/bai-dang/all-product");
  return response.data;
};