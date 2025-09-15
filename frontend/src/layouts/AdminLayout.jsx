import React, { useEffect, useState } from "react";
import Navbar from "../components/admin/Navbar";
import Footer from "../components/admin/Footer";
import { Outlet, useLocation } from "react-router-dom";

const AdminLayout = () => {
  const location = useLocation();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // check token mỗi lần đổi route
  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, [location]);

  // lắng nghe sự kiện login/logout + storage
  useEffect(() => {
    const onLogin = () => setIsLoggedIn(true);
    const onLogout = () => setIsLoggedIn(false);
    const onStorage = () => setIsLoggedIn(!!localStorage.getItem("token"));

    window.addEventListener("loginSuccess", onLogin);
    window.addEventListener("logout", onLogout);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener("loginSuccess", onLogin);
      window.removeEventListener("logout", onLogout);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-gray-50 dark:bg-gray-900">
      {isLoggedIn && <Navbar />}
      <main className="flex-1 px-4 py-6">
        <Outlet />
      </main>
      {isLoggedIn && <Footer />}
    </div>
  );
};

export default AdminLayout;
