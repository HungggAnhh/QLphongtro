import { Navigate, Outlet } from "react-router-dom";
import { useEffect, useState } from "react";

const ProtectedRoute = () => {
  const [checking, setChecking] = useState(true);
  const [ok, setOk] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setOk(!!token);
    setChecking(false);
  }, []);

  if (checking) {
    return <div className="p-4 text-gray-500">Đang kiểm tra đăng nhập...</div>;
  }

  if (!ok) {
    return <Navigate to="/admin/dangnhap" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
