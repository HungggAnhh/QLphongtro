import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AppProvider } from "./context/AppContext";
import { FavoritesProvider } from "./context/FavoritesContext";

import AdminLayout from "./layouts/AdminLayout";
import PublicLayout from "./layouts/PublicLayout";
import ProtectedRoute from "./components/public/ProtectedRoute";

import { ToastProvider } from "./context/ToastContext";

import Dashboard from "./pages/admin/Dashboard";
import PhongTro from "./pages/admin/PhongTro";
import KhachTro from "./pages/admin/KhachTro";
import HopDongThue from "./pages/admin/HopDongThue";
import DichVu from "./pages/admin/DichVu";
import ThanhToan from "./pages/admin/ThanhToan";
import HoaDonDienNuoc from "./pages/admin/HoaDonDienNuoc";
//import NguoiDung from "./pages/admin/NguoiDung";
import DangNhap from "./pages/admin/DangNhap";
import ThemPhong from "./pages/admin/ThemPhong";

import Footer from "./components/admin/Footer";
import Sidebar from "./components/admin/Sidebar";

import Home from "./pages/public/Home";
import Login from "./pages/public/Login";
import ProductDetail from "./pages/public/ProductDetail";
import Favorites from "./pages/public/Favorites";

function App() {
  return (
    <AppProvider>
      <FavoritesProvider>
        <ToastProvider>
      <Router>
        <Routes>
          {/* 👥 Trang người dùng */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/login" element={<Login />} />
            <Route path="/favorites" element={<Favorites />} />
          </Route>

          {/* 🛠 Trang quản trị */}
          <Route path="/admin">
            <Route path="dangnhap" element={<DangNhap />} />
            <Route element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
              <Route index element={<Dashboard />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="phongtro" element={<PhongTro />} />
              <Route path="khachtro" element={<KhachTro />} />
              <Route path="hopdong" element={<HopDongThue />} />
              <Route path="dichvu" element={<DichVu />} />
              <Route path="thanhtoan" element={<ThanhToan />} />
              <Route path="hoadon" element={<HoaDonDienNuoc />} />
              <Route path="themphong" element={<ThemPhong />} />
              <Route path="sidebar" element={<Sidebar />} />
              <Route path="footer" element={<Footer />} />
            </Route>
          </Route>

        </Routes>
      </Router>
      </ToastProvider>
      </FavoritesProvider>
    </AppProvider>
  );
}

export default App;
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import { AppProvider } from "./context/AppContext";
// import { FavoritesProvider } from "./context/FavoritesContext";
// import { ToastProvider } from "./context/ToastContext";

// import AdminLayout from "./layouts/AdminLayout";
// import PublicLayout from "./layouts/PublicLayout";

// // ⚡ Đã bỏ ProtectedRoute
// // import ProtectedRoute from "./components/public/ProtectedRoute";

// import Dashboard from "./pages/admin/Dashboard";
// import PhongTro from "./pages/admin/PhongTro";
// import KhachTro from "./pages/admin/KhachTro";
// import HopDongThue from "./pages/admin/HopDongThue";
// import DichVu from "./pages/admin/DichVu";
// import ThanhToan from "./pages/admin/ThanhToan";
// import HoaDonDienNuoc from "./pages/admin/HoaDonDienNuoc";
// // import NguoiDung from "./pages/admin/NguoiDung";
// import DangNhap from "./pages/admin/DangNhap";
// import ThemPhong from "./pages/admin/ThemPhong";

// import Footer from "./components/admin/Footer";
// import Sidebar from "./components/admin/Sidebar";

// import Home from "./pages/public/Home";
// import Login from "./pages/public/Login";
// import ProductDetail from "./pages/public/ProductDetail";
// import Favorites from "./pages/public/Favorites";

// function App() {
//   return (
//     <AppProvider>
//       <FavoritesProvider>
//         <ToastProvider>
//           <Router>
//             <Routes>
//               {/* 👥 Trang người dùng */}
//               <Route element={<PublicLayout />}>
//                 <Route path="/" element={<Home />} />
//                 <Route path="/product/:id" element={<ProductDetail />} />
//                 <Route path="/login" element={<Login />} />
//                 <Route path="/favorites" element={<Favorites />} />
//               </Route>

//               {/* 🛠 Trang quản trị */}
//               <Route path="/admin">
//                 <Route path="dangnhap" element={<DangNhap />} />

//                 {/* 🚀 Vào thẳng admin, không cần đăng nhập */}
//                 <Route element={<AdminLayout />}>
//                   <Route index element={<Dashboard />} />
//                   <Route path="dashboard" element={<Dashboard />} />
//                   <Route path="phongtro" element={<PhongTro />} />
//                   <Route path="khachtro" element={<KhachTro />} />
//                   <Route path="hopdong" element={<HopDongThue />} />
//                   <Route path="dichvu" element={<DichVu />} />
//                   <Route path="thanhtoan" element={<ThanhToan />} />
//                   <Route path="hoadon" element={<HoaDonDienNuoc />} />
//                   <Route path="themphong" element={<ThemPhong />} />
//                   <Route path="sidebar" element={<Sidebar />} />
//                   <Route path="footer" element={<Footer />} />
//                 </Route>
//               </Route>
//             </Routes>
//           </Router>
//         </ToastProvider>
//       </FavoritesProvider>
//     </AppProvider>
//   );
// }

// export default App;
