import React, { useState } from 'react';

const DangNhap = () => {
  const [mode, setMode] = useState('login'); // 'login', 'forgot', 'register'
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [forgotInput, setForgotInput] = useState('');
  const [registerData, setRegisterData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  // Xử lý đăng nhập
  const handleLogin = (e) => {
    e.preventDefault();
    alert(`Đăng nhập với: ${username} / ${password}`);
  };

  // Xử lý quên mật khẩu
  const handleForgot = (e) => {
    e.preventDefault();
    alert(`Yêu cầu khôi phục: ${forgotInput}`);
    setMode('login');
  };

  // Xử lý đăng ký
  const handleRegister = (e) => {
    e.preventDefault();
    if (registerData.password !== registerData.confirmPassword) {
      alert('Mật khẩu không khớp!');
      return;
    }
    alert(`Đăng ký tài khoản: ${registerData.username}`);
    setMode('login');
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-10 w-full max-w-md">
        {/* Tiêu đề */}
        <h2 className="text-2xl font-bold text-center text-gray-900 dark:text-white mb-6">
          {mode === 'login' && 'Đăng nhập hệ thống'}
          {mode === 'forgot' && 'Khôi phục mật khẩu'}
          {mode === 'register' && 'Đăng ký tài khoản'}
        </h2>

        {/* ==== FORM ĐĂNG NHẬP ==== */}
        {mode === 'login' && (
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Tên đăng nhập
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Mật khẩu
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                required
              />
            </div>

            <div className="flex justify-between text-sm">
              <button
                type="button"
                onClick={() => setMode('forgot')}
                className="text-blue-600 hover:underline dark:text-blue-400"
              >
                Quên mật khẩu?
              </button>
              <button
                type="button"
                onClick={() => setMode('register')}
                className="text-blue-600 hover:underline dark:text-blue-400"
              >
                Đăng ký
              </button>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg shadow"
            >
              Đăng nhập
            </button>
          </form>
        )}

        {/* ==== FORM QUÊN MẬT KHẨU ==== */}
        {mode === 'forgot' && (
          <form onSubmit={handleForgot} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Email hoặc Tên đăng nhập
              </label>
              <input
                type="text"
                value={forgotInput}
                onChange={(e) => setForgotInput(e.target.value)}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                required
              />
            </div>

            <div className="flex justify-between">
              <button
                type="button"
                onClick={() => setMode('login')}
                className="text-sm text-gray-600 hover:underline dark:text-gray-300"
              >
                Quay lại đăng nhập
              </button>

              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-lg shadow"
              >
                Gửi yêu cầu
              </button>
            </div>
          </form>
        )}

        {/* ==== FORM ĐĂNG KÝ ==== */}
        {mode === 'register' && (
          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Tên đăng nhập
              </label>
              <input
                type="text"
                value={registerData.username}
                onChange={(e) =>
                  setRegisterData({ ...registerData, username: e.target.value })
                }
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Email
              </label>
              <input
                type="email"
                value={registerData.email}
                onChange={(e) =>
                  setRegisterData({ ...registerData, email: e.target.value })
                }
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Mật khẩu
              </label>
              <input
                type="password"
                value={registerData.password}
                onChange={(e) =>
                  setRegisterData({ ...registerData, password: e.target.value })
                }
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Xác nhận mật khẩu
              </label>
              <input
                type="password"
                value={registerData.confirmPassword}
                onChange={(e) =>
                  setRegisterData({
                    ...registerData,
                    confirmPassword: e.target.value
                  })
                }
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                required
              />
            </div>

            <div className="flex justify-between mt-6">
              <button
                type="button"
                onClick={() => setMode('login')}
                className="text-base text-gray-600 dark:text-gray-300 hover:underline"
              >
                ← Quay lại đăng nhập
              </button>

              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2 rounded-lg shadow"
              >
                Đăng ký
              </button>
            </div>
          </form>
        )}

      </div>
    </div>
  );
};

export default DangNhap;
