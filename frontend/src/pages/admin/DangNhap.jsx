import React, { useState, useEffect } from "react";
import {
  User, Lock, Mail, Eye, EyeOff, LogIn, UserPlus,
  KeyRound, ArrowLeft, Send, Sparkles, Shield, Heart
} from "lucide-react";

const DangNhap = () => {
  const [mode, setMode] = useState("login"); // login | forgot | register
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [mounted, setMounted] = useState(false);

  const [loginForm, setLoginForm] = useState({ tenDangNhap: "", matKhau: "" });
  const [resetForm, setResetForm] = useState({ tenDangNhap: "", email: "" });
  const [registerForm, setRegisterForm] = useState({
    tenDangNhap: "",
    email: "",
    matKhau: "",
    nhapLai: "",
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!loginForm.tenDangNhap || !loginForm.matKhau) {
      alert("Vui lòng nhập đầy đủ thông tin");
      return;
    }
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      console.log("Đăng nhập với:", loginForm);
      alert("Đăng nhập thành công!");
      setIsLoading(false);
    }, 1500);
  };

  const handleForgot = async (e) => {
    e.preventDefault();
    if (!resetForm.tenDangNhap || !resetForm.email) {
      alert("Vui lòng nhập đầy đủ thông tin");
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      alert(`Gửi yêu cầu khôi phục cho: ${resetForm.tenDangNhap}, Email: ${resetForm.email}`);
      setMode("login");
      setIsLoading(false);
    }, 1500);
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!registerForm.tenDangNhap || !registerForm.email || !registerForm.matKhau || !registerForm.nhapLai) {
      alert("Vui lòng nhập đầy đủ thông tin");
      return;
    }
    if (registerForm.matKhau !== registerForm.nhapLai) {
      alert("Mật khẩu không khớp!");
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      alert(`Đăng ký thành công: ${registerForm.tenDangNhap}, Email: ${registerForm.email}`);
      setMode("login");
      setIsLoading(false);
    }, 1500);
  };

  const InputField = ({
    type,
    placeholder,
    value,
    onChange,
    icon: Icon,
    showToggle = false,
    onToggleShow,
    autoComplete = "off"
  }) => (
    <div className="relative group">
      <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-indigo-500 transition-all duration-300 z-20">
        <Icon size={20} />
      </div>
      <input
        type={type}
        autoComplete={autoComplete}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="w-full pl-12 pr-12 py-4 border-2 border-gray-200 dark:border-gray-600 rounded-2xl bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm focus:bg-white dark:focus:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-all duration-300 hover:border-indigo-300 shadow-sm hover:shadow-md focus:shadow-lg relative z-10"
      />
      {showToggle && (
        <button
          type="button"
          onClick={onToggleShow}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-indigo-500 dark:hover:text-indigo-400 transition-all duration-300 z-20 p-1 rounded-full hover:bg-indigo-50 dark:hover:bg-indigo-900/20"
        >
          {type === "password" ? <EyeOff size={20} /> : <Eye size={20} />}
        </button>
      )}
    </div>
  );

  const LoadingSpinner = () => (
    <div className="inline-flex items-center">
      <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-2"></div>
      Đang xử lý...
    </div>
  );

  const getTitle = () => {
    switch (mode) {
      case "login": return "Chào mừng trở lại";
      case "forgot": return "Khôi phục tài khoản";
      case "register": return "Tạo tài khoản mới";
      default: return "";
    }
  };

  const getSubtitle = () => {
    switch (mode) {
      case "login": return "Đăng nhập để tiếp tục hành trình";
      case "forgot": return "Nhập thông tin để khôi phục mật khẩu";
      case "register": return "Gia nhập cộng đồng của chúng tôi";
      default: return "";
    }
  };

  const getIcon = () => {
    switch (mode) {
      case "login": return Heart;
      case "forgot": return Shield;
      case "register": return Sparkles;
      default: return Heart;
    }
  };

  const TitleIcon = getIcon();

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 dark:from-gray-900 dark:via-indigo-900 dark:to-purple-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-10 left-10 w-72 h-72 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
        <div className="absolute top-20 right-10 w-96 h-96 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-1000"></div>
        <div className="absolute -bottom-8 left-20 w-80 h-80 bg-gradient-to-r from-indigo-400 to-blue-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-500"></div>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className={`absolute w-2 h-2 bg-white/20 rounded-full animate-float ${mounted ? 'opacity-100' : 'opacity-0'}`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 4}s`
            }}
          />
        ))}
      </div>

      <div className={`relative w-full max-w-md transform transition-all duration-1000 ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
        <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 dark:border-gray-700/50 overflow-hidden">
          {/* Header with animated gradient */}
          <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 p-8 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 animate-gradient-x"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-center mb-3">
                <div className="p-3 bg-white/20 rounded-full backdrop-blur-sm animate-bounce">
                  <TitleIcon size={28} className="text-white" />
                </div>
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">{getTitle()}</h2>
              <p className="text-white/80 text-sm">{getSubtitle()}</p>
              <div className="w-16 h-1 bg-white/30 rounded-full mx-auto mt-4 animate-pulse"></div>
            </div>
          </div>

          <div className="p-8">
            {mode === "login" && (
              <div className="space-y-6">
                <InputField
                  type="text"
                  placeholder="Tên đăng nhập hoặc email"
                  value={loginForm.tenDangNhap}
                  onChange={(e) => setLoginForm({ ...loginForm, tenDangNhap: e.target.value })}
                  icon={User}
                  autoComplete="username"
                />

                <InputField
                  type={showPassword ? "text" : "password"}
                  placeholder="Mật khẩu"
                  value={loginForm.matKhau}
                  onChange={(e) => setLoginForm({ ...loginForm, matKhau: e.target.value })}
                  icon={Lock}
                  showToggle={true}
                  onToggleShow={() => setShowPassword(!showPassword)}
                  autoComplete="current-password"
                />

                <div className="flex justify-between items-center text-sm">
                  <button 
                    type="button" 
                    onClick={() => setMode("forgot")} 
                    className="text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 font-medium transition-all duration-200 hover:underline flex items-center gap-1"
                  >
                    <KeyRound size={16} />
                    Quên mật khẩu?
                  </button>
                  <button 
                    type="button" 
                    onClick={() => setMode("register")} 
                    className="text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 font-medium transition-all duration-200 hover:underline flex items-center gap-1"
                  >
                    <UserPlus size={16} />
                    Đăng ký ngay
                  </button>
                </div>

                <button
                  onClick={handleLogin}
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-700 hover:via-purple-700 hover:to-pink-700 disabled:from-gray-400 disabled:via-gray-500 disabled:to-gray-600 text-white font-semibold py-4 rounded-2xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 disabled:hover:translate-y-0 transition-all duration-300 flex items-center justify-center gap-2 relative overflow-hidden group"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 group-hover:scale-105 transition-transform duration-300"></div>
                  <div className="relative z-10 flex items-center gap-2">
                    {isLoading ? <LoadingSpinner /> : (
                      <>
                        <LogIn size={20} />
                        Đăng nhập
                      </>
                    )}
                  </div>
                </button>
              </div>
            )}

            {mode === "forgot" && (
              <div className="space-y-6">
                <div className="text-center mb-6 p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-2xl border border-indigo-200 dark:border-indigo-800">
                  <Shield className="mx-auto mb-2 text-indigo-600 dark:text-indigo-400" size={24} />
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    Đừng lo lắng! Chúng tôi sẽ giúp bạn khôi phục tài khoản
                  </p>
                </div>

                <InputField
                  type="text"
                  placeholder="Tên đăng nhập"
                  value={resetForm.tenDangNhap}
                  onChange={(e) => setResetForm({ ...resetForm, tenDangNhap: e.target.value })}
                  icon={User}
                />
                <InputField
                  type="email"
                  placeholder="Email khôi phục"
                  value={resetForm.email}
                  onChange={(e) => setResetForm({ ...resetForm, email: e.target.value })}
                  icon={Mail}
                />

                <div className="flex gap-4">
                  <button 
                    type="button" 
                    onClick={() => setMode("login")} 
                    className="flex-1 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 font-semibold py-4 rounded-2xl transition-all duration-200 flex items-center justify-center gap-2 hover:shadow-md transform hover:-translate-y-0.5"
                  >
                    <ArrowLeft size={18} />
                    Quay lại
                  </button>
                  <button 
                    onClick={handleForgot} 
                    disabled={isLoading}
                    className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold py-4 rounded-2xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 disabled:hover:translate-y-0 transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    {isLoading ? <LoadingSpinner /> : (
                      <>
                        <Send size={18} />
                        Gửi yêu cầu
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            {mode === "register" && (
              <div className="space-y-6">
                <div className="text-center mb-6 p-4 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl border border-purple-200 dark:border-purple-800">
                  <Sparkles className="mx-auto mb-2 text-purple-600 dark:text-purple-400" size={24} />
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    Tham gia cùng hàng nghìn người dùng khác
                  </p>
                </div>

                <InputField
                  type="text"
                  placeholder="Tên đăng nhập"
                  value={registerForm.tenDangNhap}
                  onChange={(e) => setRegisterForm({ ...registerForm, tenDangNhap: e.target.value })}
                  icon={User}
                />
                <InputField
                  type="email"
                  placeholder="Địa chỉ email"
                  value={registerForm.email}
                  onChange={(e) => setRegisterForm({ ...registerForm, email: e.target.value })}
                  icon={Mail}
                />
                <InputField
                  type={showPassword ? "text" : "password"}
                  placeholder="Mật khẩu"
                  value={registerForm.matKhau}
                  onChange={(e) => setRegisterForm({ ...registerForm, matKhau: e.target.value })}
                  icon={Lock}
                  showToggle={true}
                  onToggleShow={() => setShowPassword(!showPassword)}
                />
                <InputField
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Xác nhận mật khẩu"
                  value={registerForm.nhapLai}
                  onChange={(e) => setRegisterForm({ ...registerForm, nhapLai: e.target.value })}
                  icon={Lock}
                  showToggle={true}
                  onToggleShow={() => setShowConfirmPassword(!showConfirmPassword)}
                />

                <div className="flex gap-4">
                  <button 
                    type="button" 
                    onClick={() => setMode("login")} 
                    className="flex-1 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 font-semibold py-4 rounded-2xl transition-all duration-200 flex items-center justify-center gap-2 hover:shadow-md transform hover:-translate-y-0.5"
                  >
                    <ArrowLeft size={18} />
                    Quay lại
                  </button>
                  <button 
                    onClick={handleRegister} 
                    disabled={isLoading}
                    className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold py-4 rounded-2xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 disabled:hover:translate-y-0 transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    {isLoading ? <LoadingSpinner /> : (
                      <>
                        <UserPlus size={18} />
                        Đăng ký
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="text-center mt-8">
          <p className="text-gray-500 dark:text-gray-400 text-sm flex items-center justify-center gap-2">
            <Heart size={16} className="text-red-400" />
            © 2025 Hệ thống quản lý nhà trọ
            <Heart size={16} className="text-red-400" />
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes gradient-x {
          0%, 100% {
            transform: translateX(0%);
          }
          50% {
            transform: translateX(-100%);
          }
        }
        
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
            opacity: 1;
          }
          50% {
            transform: translateY(-20px) rotate(180deg);
            opacity: 0.8;
          }
        }
        
        .animate-gradient-x {
          animation: gradient-x 6s ease infinite;
          background-size: 200% 200%;
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default DangNhap;