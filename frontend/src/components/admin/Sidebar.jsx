import React from "react";
import { NavLink } from "react-router-dom";
import avatar from "../../image/icon.jpg"; // ảnh avatar (nên đặt trong /src/image/)

const navItems = [
  { id: "dashboard", label: "Tổng quan" },
  { id: "phongtro", label: "Phòng trọ" },
  { id: "khachtro", label: "Khách trọ" },
  { id: "hopdong", label: "Hợp đồng" },
  { id: "dichvu", label: "Dịch vụ" },
  { id: "hoadon", label: "Hóa đơn" },
  { id: "thanhtoan", label: "Thanh toán" },
  { id: "nguoidung", label: "Tài khoản" },
];

const Sidebar = () => {
  return (
    <aside className="w-64 bg-blue-700 text-white h-screen flex flex-col">
      {/* Phần avatar + nút Đăng nhập */}
      <div className="flex flex-col items-center py-6">
        <img
          src={avatar}
          alt="avatar"
          className="w-24 h-24 rounded-full border-4 border-white mb-4 object-cover"
        />
        <NavLink
          to="/admin/dangnhap"
          className="bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium px-8 py-3 rounded shadow transition"
        >
          Đăng nhập
        </NavLink>
      </div>

      {/* Danh sách menu chính */}
      <div className="flex-1 px-4">
        <nav className="flex flex-col space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.id}
              to={`/admin/${item.id}`}
              className={({ isActive }) =>
                isActive
                  ? "bg-blue-600 text-white px-6 py-3 rounded font-semibold"
                  : "text-blue-100 hover:bg-blue-600 px-6 py-3 rounded transition"
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;
