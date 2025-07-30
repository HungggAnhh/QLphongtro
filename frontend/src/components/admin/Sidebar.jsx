import React from "react";
import avatar from "../../image/icon.jpg";
 // hoặc public/icon.jpg nếu bạn dùng ảnh trong public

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

const Sidebar = ({ activeSection, setActiveSection }) => {
  const navClass = (id) =>
    activeSection === id
      ? "text-white bg-blue-600 px-8 py-4 rounded font-semibold"
      : "text-blue-100 hover:bg-blue-600 px-4 py-2 rounded";

  return (
    <aside className="w-64 bg-blue-700 text-white h-screen flex flex-col">
      {/* Phần avatar + nút Đăng nhập */}
      <div className="flex flex-col items-center py-6">
        <img
          src={avatar}
          alt="avatar"
          className="w-30 h-25 rounded-full border-4 border-white mb-2"
        />

        {/* ✅ Box Đăng nhập có thể bấm được */}
        <button
          onClick={() => setActiveSection("dangnhap")}
          className="bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium px-8 py-4 rounded shadow"
        >
          Đăng nhập
        </button>
      </div>

      {/* Danh sách menu chính */}
      <div className="flex-1 px-8">
        <nav className="flex flex-col space-y-3">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={navClass(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;
