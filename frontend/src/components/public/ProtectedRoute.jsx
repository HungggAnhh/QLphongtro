
import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = () => {
  const isAuthenticated = !!localStorage.getItem("token"); // hoặc user info

  return isAuthenticated ? <Outlet /> : <Navigate to="/admin/dangnhap" replace />;
};

export default ProtectedRoute;
