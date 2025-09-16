import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const navItems = [
  { path: "/admin/dashboard", label: "Dashboard" },
  { path: "/admin/phongtro", label: "Phòng trọ" },
  { path: "/admin/khachtro", label: "Khách trọ" },
  { path: "/admin/hopdong", label: "Hợp đồng" },
  { path: "/admin/dichvu", label: "Dịch vụ" },
  { path: "/admin/hoadon", label: "Hóa đơn" },
  { path: "/admin/thanhtoan", label: "Thanh toán" },
  { path: "/admin/themphong", label: "Thêm Phòng" },
];

const Navbar = () => {
  const location = useLocation();
  const currentPath = location.pathname;
  const navigate = useNavigate();

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // ✅ Kiểm tra token khi component load (sử dụng key "token" giống như trong DangNhap)
  useEffect(() => {
    const token = localStorage.getItem("token"); // Đổi từ "authToken" thành "token"
    setIsLoggedIn(!!token);
    console.log("Navbar - Token found:", !!token); // Debug log
  }, [location]);

  // ✅ Lắng nghe sự kiện đăng nhập thành công
  useEffect(() => {
    const handleLoginSuccess = () => {
      console.log("Navbar - Login success event received");
      setIsLoggedIn(true);
    };

    const handleStorageChange = () => {
      const token = localStorage.getItem("token");
      console.log("Navbar - Storage changed, token:", !!token);
      setIsLoggedIn(!!token);
    };

    const handleLogout = () => {
      console.log("Navbar - Logout event received");
      setIsLoggedIn(false);
    };

    // Lắng nghe custom event
    window.addEventListener("loginSuccess", handleLoginSuccess);
    window.addEventListener("logout", handleLogout);
    
    // Lắng nghe thay đổi storage
    window.addEventListener("storage", handleStorageChange);
    
    return () => {
      window.removeEventListener("loginSuccess", handleLoginSuccess);
      window.removeEventListener("logout", handleLogout);
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  // ✅ Đăng xuất
  const handleLogout = () => {
    localStorage.removeItem("token"); // Xóa token
    setIsLoggedIn(false);
    console.log("Navbar - User logged out");
    
    // Emit logout event
    window.dispatchEvent(new Event("logout"));
    
    // Chuyển về trang đăng nhập
    navigate("/admin/dangnhap");
  };

  const navClass = (path) => {
    const base =
      "inline-flex items-center px-5 pt-3 border-b-2 text-lg font-semibold whitespace-nowrap";
    return currentPath === path
      ? `${base} border-primary-500 text-gray-900 dark:text-white`
      : `${base} border-transparent text-gray-500 dark:text-gray-300 hover:border-gray-300 hover:text-gray-700 dark:hover:text-gray-200`;
  };

  // ✅ Chỉ render navbar khi đã đăng nhập
  if (!isLoggedIn) {
    return null;
  }

  return (
    <header className="bg-white dark:bg-gray-800 shadow-sm">
      <div className="max-w-full mx-auto px-6 sm:px-8 lg:px-10">
        <div className="flex items-center justify-between min-h-[88px]">
          {/* ✅ Logo */}
          <Link to="/admin/dashboard" className="flex items-center mr-8">
            <i className="fas fa-home text-primary-600 dark:text-primary-400 text-4xl mr-3"></i>
            <span className="text-3xl font-bold text-gray-900 dark:text-white">
              Room Manager
            </span>
          </Link>

          {/* ✅ Menu */}
          <nav className="flex-1 hidden sm:flex overflow-x-auto space-x-8 scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-700">
            {navItems.map((item) => (
              <Link key={item.path} to={item.path} className={navClass(item.path)}>
                {item.label}
              </Link>
            ))}
          </nav>

          {/* ✅ Góc phải */}
          <div className="flex items-center space-x-6 ml-6">
            {/* Dark mode toggle */}
            <button
              onClick={() => document.documentElement.classList.toggle("dark")}
              className="text-gray-600 hover:text-blue-600 dark:text-gray-400 dark:hover:text-gray-200"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
              </svg>
            </button>

            {/* ✅ Nút đăng xuất (chỉ hiển thị khi đã đăng nhập) */}
            <button
              onClick={handleLogout}
              className="text-lg font-medium text-gray-700 dark:text-gray-200 hover:text-red-600 dark:hover:text-red-400 transition-colors"
            >
              Đăng xuất
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;