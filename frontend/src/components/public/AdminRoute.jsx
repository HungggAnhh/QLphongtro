// /src/components/public/AdminRoute.jsx
import { Navigate, Outlet } from "react-router-dom";
import { isLoggedIn, isAdmin } from "/src/utils/auth.js"; // hoặc ../.. theo cấu trúc của bạn

const AdminRoute = () => {
  const ok = isLoggedIn() && isAdmin();
  return ok ? <Outlet /> : <Navigate to="/admin/dangnhap" replace />;
};

export default AdminRoute;
