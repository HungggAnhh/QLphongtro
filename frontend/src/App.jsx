import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Dashboard from "./components/Dashboard";
import Tasks from "./components/Tasks";
import Inventory from "./components/Inventory";
import Schedule from "./components/Schedule";
import PhongTro from "./components/PhongTro";
import KhachTro from "./components/KhachTro";
import HopDongThue from "./components/HopDongThue";
import DichVu from "./components/DichVu";
import ThanhToan from "./components/ThanhToan";
import HoaDonDienNuoc from "./components/HoaDonDienNuoc";
import NguoiDung from "./components/NguoiDung";
import DangNhap from "./components/DangNhap";
import { AppProvider } from "./context/AppContext";

function App() {
  return (
    <AppProvider>
      <Router>
        <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-900">
          <Navbar />
          <main className="flex-grow px-4 py-6">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/tasks" element={<Tasks />} />
              <Route path="/inventory" element={<Inventory />} />
              <Route path="/schedule" element={<Schedule />} />
              <Route path="/phongtro" element={<PhongTro />} />
              <Route path="/khachtro" element={<KhachTro />} />
              <Route path="/hopdong" element={<HopDongThue />} />
              <Route path="/dichvu" element={<DichVu />} />
              <Route path="/thanhtoan" element={<ThanhToan />} />
              <Route path="/hoadon" element={<HoaDonDienNuoc />} />
              <Route path="/nguoidung" element={<NguoiDung />} />
              <Route path="/dangnhap" element={<DangNhap />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;
