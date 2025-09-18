// import { Navigate, Outlet, useLocation } from "react-router-dom";
// import { useEffect, useMemo, useState } from "react";
// import { useUser } from "@clerk/clerk-react";

// /**
//  * Dùng để bảo vệ route.
//  * - Nếu chỉ cần đăng nhập: <ProtectedRoute />
//  * - Nếu cần admin:          <ProtectedRoute requireAdmin />
//  *
//  * Tiêu chí pass:
//  *  - Đăng nhập qua Clerk (isSignedIn) HOẶC có token trong localStorage (fallback).
//  *  - Nếu requireAdmin = true → role phải là "ADMIN" (đọc từ Clerk publicMetadata.role hoặc localStorage.role).
//  */
// export default function ProtectedRoute({ requireAdmin = false }) {
//   const location = useLocation();
//   const { isLoaded, isSignedIn, user } = useUser();
//   const [ok, setOk] = useState(false);

//   // Lấy role: ưu tiên Clerk publicMetadata.role, fallback localStorage.role
//   const role = useMemo(() => {
//     const fromClerk = (
//       user?.publicMetadata?.role ||
//       user?.unsafeMetadata?.role ||
//       ""
//     )
//       .toString()
//       .toUpperCase();

//     const fromStorage = (localStorage.getItem("role") || "")
//       .toString()
//       .toUpperCase();

//     return fromClerk || fromStorage;
//   }, [user]);

//   useEffect(() => {
//     if (!isLoaded) return;
//     const hasToken = !!localStorage.getItem("token"); // nếu bạn lưu token sau đăng nhập
//     const signedOk = isSignedIn || hasToken;
//     const adminOk = !requireAdmin || role === "ADMIN";
//     setOk(signedOk && adminOk);
//   }, [isLoaded, isSignedIn, role, requireAdmin]);

//   if (!isLoaded) {
//     return <div className="p-4 text-gray-500">Đang kiểm tra đăng nhập…</div>;
//   }

//   if (!ok) {
//     // Đã đăng nhập nhưng không phải admin → đẩy về trang chủ
//     if (isSignedIn && requireAdmin && role !== "ADMIN") {
//       return <Navigate to="/" replace />;
//     }
//     // Chưa đăng nhập → đẩy về trang login admin
//     return <Navigate to="/admin/dangnhap" replace state={{ from: location }} />;
//   }

//   return <Outlet />;
// }
// src/components/public/ProtectedRoute.jsx
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

const ProtectedRoute = () => {
  const location = useLocation();
  const [checking, setChecking] = useState(true);
  const [ok, setOk] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token"); // token do trang admin login của bạn lưu
    setOk(!!token);
    setChecking(false);
  }, []);

  if (checking) {
    return <div className="p-4 text-gray-500">Đang kiểm tra đăng nhập...</div>;
  }

  return ok ? (
    <Outlet />
  ) : (
    <Navigate to="/admin/dangnhap" replace state={{ from: location }} />
  );
};

export default ProtectedRoute;
