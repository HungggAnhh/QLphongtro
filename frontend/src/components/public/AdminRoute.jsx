// // /src/components/public/AdminRoute.jsx
// import { Navigate, Outlet } from "react-router-dom";
// import { isLoggedIn, isAdmin } from "/src/utils/auth.js"; // hoặc ../.. theo cấu trúc của bạn

// const AdminRoute = () => {
//   const ok = isLoggedIn() && isAdmin();
//   return ok ? <Outlet /> : <Navigate to="/admin/dangnhap" replace />;
// };

// export default AdminRoute;
// src/components/public/AdminRoute.jsx
import { Navigate, Outlet, useLocation } from "react-router-dom";

const AdminRoute = () => {
  const location = useLocation();
  const role = localStorage.getItem("role"); // bạn set "ADMIN" sau khi login admin
  const isAdmin = role === "ADMIN";

  return isAdmin ? (
    <Outlet />
  ) : (
    <Navigate to="/admin/dangnhap" replace state={{ from: location }} />
  );
};

export default AdminRoute;
