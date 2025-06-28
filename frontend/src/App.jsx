import React, { useState } from 'react';
import Sidebar from './components/Sidebar'; // ✅ đúng
import Dashboard from './components/Dashboard';
import Tasks from './components/Tasks';
import Inventory from './components/Inventory';
import Schedule from './components/Schedule';
import PhongTro from './components/PhongTro';
import KhachTro from './components/KhachTro';
import HopDongThue from './components/HopDongThue';
import DichVu from './components/DichVu';
import ThanhToan from './components/ThanhToan';
import HoaDonDienNuoc from './components/HoaDonDienNuoc';
import NguoiDung from './components/NguoiDung';
import DangNhap from './components/DangNhap';

import { AppProvider } from './context/AppContext';

function App() {
  const [activeSection, setActiveSection] = useState('dashboard');

  return (
    <AppProvider>
      <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900">
        {/* 🧭 Sidebar bên trái */}
        <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} />

        {/* 📄 Nội dung chính bên phải */}
        <main className="flex-1 p-6 overflow-auto">
          {activeSection === 'dashboard' && <Dashboard />}
          {activeSection === 'tasks' && <Tasks />}
          {activeSection === 'inventory' && <Inventory />}
          {activeSection === 'schedule' && <Schedule />}
          {activeSection === 'phongtro' && <PhongTro />}
          {activeSection === 'khachtro' && <KhachTro />}
          {activeSection === 'hopdong' && <HopDongThue />}
          {activeSection === 'dichvu' && <DichVu />}
          {activeSection === 'thanhtoan' && <ThanhToan />}
          {activeSection === 'khu' && <Khu />}
          {activeSection === 'dichvuphong' && <DichVuPhong />}
          {activeSection === 'hoadon' && <HoaDonDienNuoc />}
          {activeSection === 'nguoidung' && <NguoiDung />}
          {activeSection === 'dangnhap' && <DangNhap />}
        </main>
      </div>
    </AppProvider>
  );
}

export default App;
