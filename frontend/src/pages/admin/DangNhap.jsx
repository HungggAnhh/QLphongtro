import { useSignIn, useAuth } from "@clerk/clerk-react";
import React, { useState, useEffect } from "react";

import {
  User,
  Lock,
  Mail,
  Eye,
  EyeOff,
  LogIn,
  UserPlus,
  KeyRound,
  ArrowLeft,
  Send,
  Sparkles,
  Shield,
  Heart,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
 // ✅ Thêm Clerk

// ✅ TÁCH COMPONENT InputField RA NGOÀI
const InputField = ({
  type,
  placeholder,
  value,
  onChange,
  icon: Icon,
  showToggle = false,
  onToggleShow,
  autoComplete = "off",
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

const DangNhap = () => {
  const [mode, setMode] = useState("login");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [mounted, setMounted] = useState(false);
  const navigate = useNavigate();

  // ✅ Clerk hooks
  const { isLoaded, signIn, setActive } = useSignIn();
  const { isSignedIn } = useAuth(); 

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

  // ✅ handleLogin dùng Clerk
  const handleLogin = async (e) => {
  e.preventDefault();

  if (!isLoaded) {
    alert("Clerk chưa sẵn sàng. Vui lòng thử lại.");
    return;
  }

  // Nếu đã đăng nhập thì chuyển luôn
  if (isSignedIn) {
    navigate("/admin/dashboard");
    return;
  }

  if (!loginForm.tenDangNhap || !loginForm.matKhau) {
    alert("Vui lòng nhập đầy đủ thông tin");
    return;
  }

  setIsLoading(true);
  try {
    const result = await signIn.create({
      identifier: loginForm.tenDangNhap.trim(),
      password: loginForm.matKhau
    });

    if (result.status === "complete") {
      await setActive({ session: result.createdSessionId });
      alert("Đăng nhập thành công!");
      navigate("/admin/dashboard");
    } else {
      console.warn("Cần thêm bước xác thực:", result);
      alert("Cần thêm bước xác thực khác. Vui lòng kiểm tra lại.");
    }
  } catch (err) {
    console.error("Lỗi đăng nhập Clerk:", err);
    if (err.errors && err.errors[0]) {
      alert(`Lỗi: ${err.errors[0].message}`);
    } else {
      alert("Không thể đăng nhập. Vui lòng thử lại.");
    }
  } finally {
    setIsLoading(false);
  }
};

  const handleForgot = async (e) => {
    e.preventDefault();
    if (!resetForm.tenDangNhap || !resetForm.email) {
      alert("Vui lòng nhập đầy đủ thông tin");
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      alert(
        `Gửi yêu cầu khôi phục cho: ${resetForm.tenDangNhap}, Email: ${resetForm.email}`
      );
      setMode("login");
      setIsLoading(false);
    }, 1500);
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (
      !registerForm.tenDangNhap ||
      !registerForm.email ||
      !registerForm.matKhau ||
      !registerForm.nhapLai
    ) {
      alert("Vui lòng nhập đầy đủ thông tin");
      return;
    }
    if (registerForm.matKhau !== registerForm.nhapLai) {
      alert("Mật khẩu không khớp!");
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      alert(
        `Đăng ký thành công: ${registerForm.tenDangNhap}, Email: ${registerForm.email}`
      );
      setMode("login");
      setIsLoading(false);
    }, 1500);
  };

  const LoadingSpinner = () => (
    <div className="inline-flex items-center">
      <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-2"></div>
      Đang xử lý...
    </div>
  );

  const getTitle = () => {
    switch (mode) {
      case "login":
        return "Chào mừng trở lại";
      case "forgot":
        return "Khôi phục tài khoản";
      case "register":
        return "Tạo tài khoản mới";
      default:
        return "";
    }
  };

  const getSubtitle = () => {
    switch (mode) {
      case "login":
        return "Đăng nhập để tiếp tục hành trình";
      case "forgot":
        return "Nhập thông tin để khôi phục mật khẩu";
      case "register":
        return "Gia nhập cộng đồng của chúng tôi";
      default:
        return "";
    }
  };

  const getIcon = () => {
    switch (mode) {
      case "login":
        return Heart;
      case "forgot":
        return Shield;
      case "register":
        return Sparkles;
      default:
        return Heart;
    }
  };

  const TitleIcon = getIcon();

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 dark:from-gray-900 dark:via-indigo-900 dark:to-purple-900 flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className={`absolute w-2 h-2 bg-white/20 rounded-full animate-float ${
              mounted ? "opacity-100" : "opacity-0"
            }`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      <div
        className={`relative w-full max-w-md transform transition-all duration-1000 ${
          mounted ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
        }`}
      >
        <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 dark:border-gray-700/50 overflow-hidden">
          <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 p-8 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 animate-gradient-x"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-center mb-3">
                <div className="p-3 bg-white/20 rounded-full backdrop-blur-sm animate-bounce">
                  <TitleIcon size={28} className="text-white" />
                </div>
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">
                {getTitle()}
              </h2>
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
                  onChange={(e) =>
                    setLoginForm({ ...loginForm, tenDangNhap: e.target.value })
                  }
                  icon={User}
                  autoComplete="username"
                />
                <InputField
                  type={showPassword ? "text" : "password"}
                  placeholder="Mật khẩu"
                  value={loginForm.matKhau}
                  onChange={(e) =>
                    setLoginForm({ ...loginForm, matKhau: e.target.value })
                  }
                  icon={Lock}
                  showToggle={true}
                  onToggleShow={() => setShowPassword(!showPassword)}
                  autoComplete="current-password"
                />
                <div className="flex justify-between text-sm">
                  <button
                    type="button"
                    onClick={() => setMode("forgot")}
                    className="text-indigo-600 hover:underline flex gap-1 items-center"
                  >
                    <KeyRound size={16} /> Quên mật khẩu?
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode("register")}
                    className="text-indigo-600 hover:underline flex gap-1 items-center"
                  >
                    <UserPlus size={16} /> Đăng ký ngay
                  </button>
                </div>
                <button
                  onClick={handleLogin}
                  disabled={isLoading}
                  className="w-full py-4 rounded-2xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition flex justify-center items-center gap-2"
                >
                  {isLoading ? (
                    <LoadingSpinner />
                  ) : (
                    <>
                      <LogIn size={20} /> Đăng nhập
                    </>
                  )}
                </button>
              </div>
            )}

            {mode === "forgot" && (
              <div className="space-y-6">
                <InputField
                  type="text"
                  placeholder="Tên đăng nhập"
                  value={resetForm.tenDangNhap}
                  onChange={(e) =>
                    setResetForm({ ...resetForm, tenDangNhap: e.target.value })
                  }
                  icon={User}
                />
                <InputField
                  type="email"
                  placeholder="Email khôi phục"
                  value={resetForm.email}
                  onChange={(e) =>
                    setResetForm({ ...resetForm, email: e.target.value })
                  }
                  icon={Mail}
                />
                <div className="flex gap-4">
                  <button
                    onClick={() => setMode("login")}
                    className="flex-1 py-4 rounded-2xl bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold flex justify-center items-center gap-2"
                  >
                    <ArrowLeft size={18} /> Quay lại
                  </button>
                  <button
                    onClick={handleForgot}
                    disabled={isLoading}
                    className="flex-1 py-4 rounded-2xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 flex justify-center items-center gap-2"
                  >
                    {isLoading ? (
                      <LoadingSpinner />
                    ) : (
                      <>
                        <Send size={18} /> Gửi yêu cầu
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            {mode === "register" && (
              <div className="space-y-6">
                <InputField
                  type="text"
                  placeholder="Tên đăng nhập"
                  value={registerForm.tenDangNhap}
                  onChange={(e) =>
                    setRegisterForm({
                      ...registerForm,
                      tenDangNhap: e.target.value,
                    })
                  }
                  icon={User}
                />
                <InputField
                  type="email"
                  placeholder="Địa chỉ email"
                  value={registerForm.email}
                  onChange={(e) =>
                    setRegisterForm({ ...registerForm, email: e.target.value })
                  }
                  icon={Mail}
                />
                <InputField
                  type={showPassword ? "text" : "password"}
                  placeholder="Mật khẩu"
                  value={registerForm.matKhau}
                  onChange={(e) =>
                    setRegisterForm({
                      ...registerForm,
                      matKhau: e.target.value,
                    })
                  }
                  icon={Lock}
                  showToggle={true}
                  onToggleShow={() => setShowPassword(!showPassword)}
                />
                <InputField
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Xác nhận mật khẩu"
                  value={registerForm.nhapLai}
                  onChange={(e) =>
                    setRegisterForm({
                      ...registerForm,
                      nhapLai: e.target.value,
                    })
                  }
                  icon={Lock}
                  showToggle={true}
                  onToggleShow={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                />
                <div className="flex gap-4">
                  <button
                    onClick={() => setMode("login")}
                    className="flex-1 py-4 rounded-2xl bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold flex justify-center items-center gap-2"
                  >
                    <ArrowLeft size={18} /> Quay lại
                  </button>
                  <button
                    onClick={handleRegister}
                    disabled={isLoading}
                    className="flex-1 py-4 rounded-2xl bg-purple-600 text-white font-semibold hover:bg-purple-700 flex justify-center items-center gap-2"
                  >
                    {isLoading ? (
                      <LoadingSpinner />
                    ) : (
                      <>
                        <UserPlus size={18} /> Đăng ký
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="text-center mt-8 text-sm text-gray-500 dark:text-gray-400 flex justify-center items-center gap-2">
          <Heart size={16} className="text-red-400" />
          © 2025 Hệ thống quản lý nhà trọ
          <Heart size={16} className="text-red-400" />
        </div>
      </div>

      <style jsx>{`
        @keyframes gradient-x {
          0%,
          100% {
            transform: translateX(0%);
          }
          50% {
            transform: translateX(-100%);
          }
        }

        @keyframes float {
          0%,
          100% {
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
