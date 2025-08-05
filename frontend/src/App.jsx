import { BrowserRouter as Router, Routes, Route,Navigate } from "react-router-dom";
import { AppProvider } from "./context/AppContext";

import AdminLayout from "./layouts/AdminLayout";
import PublicLayout from "./layouts/PublicLayout";
import AddBaiDangForm from "./pages/admin/AddBaiDangForm";


import Dashboard from "./pages/admin/Dashboard";
import PhongTro from "./pages/admin/PhongTro";
import KhachTro from "./pages/admin/KhachTro";
import HopDongThue from "./pages/admin/HopDongThue";
import DichVu from "./pages/admin/DichVu";
import ThanhToan from "./pages/admin/ThanhToan";
import HoaDonDienNuoc from "./pages/admin/HoaDonDienNuoc";
import NguoiDung from "./pages/admin/NguoiDung";
import DangNhap from "./pages/admin/DangNhap";
import ThemPhong from "./pages/admin/ThemPhong";
import Tasks from "./components/admin/Tasks";
import Inventory from "./components/admin/Inventory";
import Schedule from "./components/admin/Schedule";
import Footer from "./components/admin/Footer";
import Sidebar from "./components/admin/Sidebar";


import Home from "./pages/public/Home";
import Login from "./pages/public/Login";
import ProductDetail from "./pages/public/ProductDetail";

function App() {
  return (
    <AppProvider>
      <Router>
        <Routes>
          {/* 👥 Trang người dùng */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/login" element={<Login />} />
          </Route>

          {/* 🛠 Trang quản trị */}
          <Route path="/admin">
            {/**/}
            {/*<Route index element={<Navigate to="dangnhap" replace />} />*/}
            <Route path="dangnhap" element={<DangNhap />} />

            <Route element={<AdminLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="phongtro" element={<PhongTro />} />
              <Route path="khachtro" element={<KhachTro />} />
              <Route path="hopdong" element={<HopDongThue />} />
              <Route path="dichvu" element={<DichVu />} />
              <Route path="thanhtoan" element={<ThanhToan />} />
              <Route path="hoadon" element={<HoaDonDienNuoc />} />
              <Route path="nguoidung" element={<NguoiDung />} />

              <Route path="them-bai-dang" element={<AddBaiDangForm />} />


              <Route path="themphong" element={<ThemPhong />} />

              <Route path="tasks" element={<Tasks />} />
              <Route path="inventory" element={<Inventory />} />
              <Route path="schedule" element={<Schedule />} />
              <Route path="sidebar" element={<Sidebar />} />
              <Route path="footer" element={<Footer />} />

            </Route>
          </Route>
        </Routes>
      </Router>
    </AppProvider>
  );
}

export default App;
