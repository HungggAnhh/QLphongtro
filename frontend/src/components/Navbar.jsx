import React from "react";
import { Link, useLocation } from "react-router-dom";

const navItems = [
  { path: "/", label: "Dashboard" },
  { path: "/phongtro", label: "Phòng trọ" },
  { path: "/khachtro", label: "Khách trọ" },
  { path: "/hopdong", label: "Hợp đồng" },
  { path: "/dichvu", label: "Dịch vụ" },
  { path: "/hoadon", label: "Hóa đơn" },
  { path: "/thanhtoan", label: "Thanh toán" },
  { path: "/nguoidung", label: "Tài khoản" },
];

const Navbar = () => {
  const location = useLocation();
  const currentPath = location.pathname;

  const navClass = (path) => {
    const base =
      "inline-flex items-center px-5 pt-3 border-b-2 text-lg font-semibold whitespace-nowrap";
    return currentPath === path
      ? `${base} border-primary-500 text-gray-900 dark:text-white`
      : `${base} border-transparent text-gray-500 dark:text-gray-300 hover:border-gray-300 hover:text-gray-700 dark:hover:text-gray-200`;
  };

  return (
    <header className="bg-white dark:bg-gray-800 shadow-sm">
      <div className="max-w-full mx-auto px-6 sm:px-8 lg:px-10">
        <div className="flex items-center justify-between min-h-[88px]">
          {/* Logo */}
          <div className="flex items-center mr-8">
            <i className="fas fa-home text-primary-600 dark:text-primary-400 text-4xl mr-3"></i>
            <span className="text-3xl font-bold text-gray-900 dark:text-white">
              Room Manager
            </span>
          </div>

          {/* Navigation menu */}
          <nav className="flex-1 hidden sm:flex overflow-x-auto space-x-8 scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-700">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={navClass(item.path)}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Góc phải: dark mode + đăng nhập */}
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

            {/* Nút đăng nhập */}
            <Link
              to="/dangnhap"
              className="text-lg font-medium text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400"
            >
              Đăng nhập
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
