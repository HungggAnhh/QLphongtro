import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const DangNhap = () => {
  const [isQuenMatKhau, setIsQuenMatKhau] = useState(false);
  const [mode, setMode] = useState("login");
  const [loginForm, setLoginForm] = useState({ tenDangNhap: "", matKhau: "" });
  const [resetForm, setResetForm] = useState({ tenDangNhap: "", email: "" });

  const navigator = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:8080/api/auth/login",
        loginForm
      );
      const token = response.data.token;

      localStorage.setItem("token", token);
      alert("Đăng nhập thành công!");
      navigator("/");
    } catch (error) {
      console.error("Lỗi chi tiết:", error);
      if (error.response && error.response.status === 401) {
        alert("Tên đăng nhập hoặc mật khẩu không đúng.");
      } else {
        console.error("Lỗi hệ thống:", error);
        alert("Lỗi hệ thống. Vui lòng thử lại sau.");
      }
    }
  };

  // Xử lý quên mật khẩu
  const handleForgot = (e) => {
    e.preventDefault();
    alert(
      `Yêu cầu khôi phục: ${resetForm.tenDangNhap}, Email: ${resetForm.email}`
    );
    setMode("login");
  };

  // Xử lý đăng ký
  const handleRegister = (e) => {
    e.preventDefault();

    alert(`Yêu cầu đặt lại mật khẩu cho: ${resetForm.tenDangNhap}`);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-10 w-full max-w-md">
        {/* Tiêu đề */}
        <h2 className="text-2xl font-bold text-center text-gray-900 dark:text-white mb-6">
          {isQuenMatKhau ? "Quên mật khẩu" : "Đăng nhập hệ thống"}
        </h2>

        {/* ==== FORM ĐĂNG NHẬP ==== */}
        {mode === "login" && (
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Tên đăng nhập
              </label>
              <input
                type="text"
                value={resetForm.tenDangNhap}
                onChange={(e) =>
                  setResetForm({ ...resetForm, tenDangNhap: e.target.value })
                }
                className="input"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Email khôi phục
              </label>
              <input
                type="email"
                value={resetForm.email}
                onChange={(e) =>
                  setResetForm({ ...resetForm, email: e.target.value })
                }
                className="input"
                required
              />
            </div>

            <div className="flex justify-between">
              <button
                type="button"
                onClick={() => setMode("login")}
                className="text-sm text-gray-600 hover:underline dark:text-gray-300"
              >
                Quay lại đăng nhập
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                Gửi yêu cầu
              </button>
            </div>
          </form>
        )}

        {/* ==== FORM ĐĂNG KÝ ==== */}
        {mode === "register" && (
          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Tên đăng nhập
              </label>
              <input
                type="text"
                value={loginForm.tenDangNhap}
                onChange={(e) =>
                  setLoginForm({ ...loginForm, tenDangNhap: e.target.value })
                }
                className="input"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Mật khẩu
              </label>
              <input
                type="password"
                value={loginForm.matKhau}
                onChange={(e) =>
                  setLoginForm({ ...loginForm, matKhau: e.target.value })
                }
                className="input"
                required
              />
            </div>

            <div className="flex justify-between mt-6">
              <button
                type="button"
                onClick={() => setMode("login")}
                className="text-base text-gray-600 dark:text-gray-300 hover:underline"
              >
                ← Quay lại đăng nhập
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-primary-600 text-white rounded hover:bg-primary-700"
              >
                Đăng nhập
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default DangNhap;
