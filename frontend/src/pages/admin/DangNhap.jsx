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
  CheckCircle,
  RefreshCw,
  Clock,
} from "lucide-react";

// Component InputField tái sử dụng
const InputField = ({
  type,
  placeholder,
  value,
  onChange,
  icon: Icon,
  showToggle = false,
  onToggleShow,
  autoComplete = "off",
  maxLength,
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
      maxLength={maxLength}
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

// Component cho OTP Input
const OTPInput = ({ value, onChange, length = 6 }) => {
  const [otp, setOtp] = useState(new Array(length).fill(""));

  useEffect(() => {
    onChange(otp.join(""));
  }, [otp, onChange]);

  const handleChange = (element, index) => {
    if (isNaN(element.value)) return false;

    setOtp([...otp.map((d, idx) => (idx === index ? element.value : d))]);

    // Focus next input
    if (element.nextSibling && element.value) {
      element.nextSibling.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      e.target.previousSibling.focus();
    }
  };

  return (
    <div className="flex justify-center gap-3">
      {otp.map((data, index) => (
        <input
          key={index}
          type="text"
          maxLength="1"
          value={data}
          onChange={(e) => handleChange(e.target, index)}
          onKeyDown={(e) => handleKeyDown(e, index)}
          onFocus={(e) => e.target.select()}
          className="w-12 h-12 text-center text-xl font-bold border-2 border-gray-200 dark:border-gray-600 rounded-xl bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm focus:bg-white dark:focus:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-gray-900 dark:text-white transition-all duration-300 hover:border-indigo-300"
        />
      ))}
    </div>
  );
};

const DangNhap = () => {
  const [mode, setMode] = useState("login"); // login, register, forgot, newPassword, otp
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmNewPassword, setShowConfirmNewPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [countdown, setCountdown] = useState(0);

  // Form states
  const [loginForm, setLoginForm] = useState({ tenDangNhap: "", matKhau: "" });
  const [resetForm, setResetForm] = useState({ tenDangNhap: "", email: "" });
  const [otpForm, setOtpForm] = useState({ otp: "" });
  const [passwordForm, setPasswordForm] = useState({
    matKhauMoi: "",
    xacNhanMatKhau: "",
  });
  const [registerForm, setRegisterForm] = useState({
    tenDangNhap: "",
    email: "",
    matKhau: "",
    nhapLai: "",
  });

  useEffect(() => {
    setMounted(true);
    const token = localStorage.getItem("token");

    if (token) {
      // Simulate navigation to dashboard
      console.log("Token found, would navigate to dashboard");
    }
  }, []);

  // Countdown timer cho OTP
  useEffect(() => {
    let interval;
    if (countdown > 0) {
      interval = setInterval(() => {
        setCountdown(countdown - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [countdown]);

  const LoadingSpinner = () => (
    <div className="inline-flex items-center">
      <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-2"></div>
      Đang xử lý...
    </div>
  );

  // Login handler
  const handleLogin = async () => {
    if (!loginForm.tenDangNhap || !loginForm.matKhau) {
      alert("Vui lòng nhập đầy đủ thông tin");
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch(
        "http://localhost:8080/api/nguoi-dung/dang-nhap",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            identifier: loginForm.tenDangNhap.trim(),
            matKhau: loginForm.matKhau,
          }),
        }
      );

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);

        if (errorData && errorData.message) {
          throw new Error(errorData.message);
        }

        switch (response.status) {
          case 400:
            throw new Error("Yêu cầu không hợp lệ. Vui lòng kiểm tra thông tin!");
          case 401:
            throw new Error("Sai tên đăng nhập hoặc mật khẩu!");
          case 404:
            throw new Error("Tài khoản không tồn tại!");
          case 500:
            throw new Error("Lỗi máy chủ. Vui lòng thử lại sau!");
          default:
            throw new Error("Đăng nhập thất bại, vui lòng thử lại!");
        }
      }

      const data = await response.json();
      localStorage.setItem("token", data.token);

      window.dispatchEvent(new Event("loginSuccess"));
      console.log("Login successful, token saved");

      // Simulate navigation
      alert("Đăng nhập thành công!");
    } catch (err) {
      console.error("Lỗi đăng nhập:", err);
      alert(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  // Send OTP for password reset
  const handleSendOTP = async () => {
    if (!resetForm.tenDangNhap || !resetForm.email) {
      alert("Vui lòng nhập đầy đủ thông tin");
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch(
        "http://localhost:8080/api/nguoi-dung/quen-mat-khau",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            tenDangNhap: resetForm.tenDangNhap.trim(),
            email: resetForm.email.trim(),
          }),
        }
      );

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);

        if (errorData && errorData.message) {
          throw new Error(errorData.message);
        }

        switch (response.status) {
          case 400:
            throw new Error("Thông tin yêu cầu không hợp lệ!");
          case 404:
            throw new Error("Tài khoản hoặc email không tồn tại!");
          case 500:
            throw new Error("Lỗi máy chủ. Vui lòng thử lại!");
          default:
            throw new Error("Không thể gửi yêu cầu, vui lòng thử lại!");
        }
      }

      console.log("OTP sent successfully");
      setMode("newPassword"); // Đổi từ "otp" thành "newPassword"
      setCountdown(300); // 5 phút countdown

    } catch (err) {
      console.error("Lỗi gửi OTP:", err);
      alert(err.message);
    } finally {
      setIsLoading(false);
    }
  };


  // Set new password - sẽ gửi OTP sau khi đặt password
  const handleSetNewPassword = async () => {
    // Verify OTP
    const handleVerifyOTP = async () => {
      if (!otpForm.otp || otpForm.otp.length !== 6) {
        alert("Vui lòng nhập đầy đủ mã OTP");
        return;
      }

      setIsLoading(true);
      try {
        const response = await fetch(
          "http://localhost:8080/api/nguoi-dung/dat",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              tenDangNhap: resetForm.tenDangNhap.trim(),
              email: resetForm.email.trim(),
              otp: otpForm.otp,
            }),
          }
        );

        if (!response.ok) {
          const errorData = await response.json().catch(() => null);

          if (errorData && errorData.message) {
            throw new Error(errorData.message);
          }

          switch (response.status) {
            case 400:
              throw new Error("Mã OTP không hợp lệ!");
            case 404:
              throw new Error("Mã OTP đã hết hạn hoặc không tồn tại!");
            case 500:
              throw new Error("Lỗi máy chủ. Vui lòng thử lại!");
            default:
              throw new Error("Xác thực thất bại, vui lòng thử lại!");
          }
        }

        console.log("OTP verified successfully");
        setMode("newPassword");
      
      } catch (err) {
        console.error("Lỗi xác thức OTP:", err);
        alert(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    // Reset password
    const handleResetPassword = async () => {

      if (!passwordForm.matKhauMoi || !passwordForm.xacNhanMatKhau) {
        alert("Vui lòng nhập đầy đủ thông tin");
        return;
      }

      if (passwordForm.matKhauMoi !== passwordForm.xacNhanMatKhau) {
        alert("Mật khẩu xác nhận không khớp!");
        return;
      }

      if (passwordForm.matKhauMoi.length < 6) {
        alert("Mật khẩu phải có ít nhất 6 ký tự!");
        return;
      }

      // Chuyển sang bước OTP để xác thực
      setMode("otp");
      setCountdown(300); // Bắt đầu đếm ngược 5 phút
      alert("Mã OTP xác thực đã được gửi tới email của bạn!");
    };

    // Verify OTP và hoàn thành đổi mật khẩu
    // const handleVerifyOTP = async () => {
    //   if (!otpForm.otp || otpForm.otp.length !== 6) {
    //     alert("Vui lòng nhập đầy đủ mã OTP");
    //     return;
    //   }

    //   setIsLoading(true);
    //   try {
    //     const response = await fetch(
    //       "http://localhost:8080/api/nguoi-dung/dat-lai-mat-khau",
    //       {
    //         method: "POST",
    //         headers: { "Content-Type": "application/json" },
    //         body: JSON.stringify({
    //           tenDangNhap: resetForm.tenDangNhap.trim(),
    //           email: resetForm.email.trim(),
    //           otp: otpForm.otp,
    //           matKhauMoi: passwordForm.matKhauMoi,
    //         }),
    //       }
    //     );

    //     if (!response.ok) {
    //       const errorData = await response.json().catch(() => null);

    //       if (errorData && errorData.message) {
    //         throw new Error(errorData.message);
    //       }

    //       switch (response.status) {
    //         case 400:
    //           throw new Error("Mã OTP không hợp lệ!");
    //         case 404:
    //           throw new Error("Mã OTP đã hết hạn hoặc không tồn tại!");
    //         case 500:
    //           throw new Error("Lỗi máy chủ. Vui lòng thử lại!");
    //         default:
    //           throw new Error("Xác thực thất bại, vui lòng thử lại!");
    //       }
    //     }

    //     console.log("Password reset successfully");
    //     alert("Đặt lại mật khẩu thành công! Vui lòng đăng nhập với mật khẩu mới.");

    //     // Reset all forms
    //     setResetForm({ tenDangNhap: "", email: "" });
    //     setOtpForm({ otp: "" });
    //     setPasswordForm({ matKhauMoi: "", xacNhanMatKhau: "" });
    //     setMode("login");

    //   } catch (err) {
    //     console.error("Lỗi xác thực OTP:", err);
    //     alert(err.message);
    //   } finally {
    //     setIsLoading(false);
    //   }
    // };

    // Resend OTP
    const handleResendOTP = async () => {
      if (countdown > 0) return;

      setIsLoading(true);
      try {
        const response = await fetch(
          "http://localhost:8080/api/nguoi-dung/quen-mat-khau",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              tenDangNhap: resetForm.tenDangNhap.trim(),
              email: resetForm.email.trim(),
            }),
          }
        );

        if (response.ok) {
          setCountdown(300);
          alert("Mã OTP mới đã được gửi!");
        }
      } catch (err) {
        console.error("Lỗi gửi lại OTP:", err);
      } finally {
        setIsLoading(false);
      }
    };

    // Register handler
    const handleRegister = async () => {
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
      try {
        const response = await fetch(
          "http://localhost:8080/api/nguoi-dung/dang-ky",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              tenDangNhap: registerForm.tenDangNhap.trim(),
              email: registerForm.email.trim(),
              matKhau: registerForm.matKhau,
            }),
          }
        );

        if (!response.ok) {
          const errorData = await response.json().catch(() => null);

          if (errorData && errorData.message) {
            throw new Error(errorData.message);
          }

          switch (response.status) {
            case 400:
              throw new Error("Thông tin không hợp lệ. Vui lòng kiểm tra!");
            case 409:
              throw new Error("Tên đăng nhập hoặc email đã tồn tại!");
            case 500:
              throw new Error("Lỗi máy chủ. Vui lòng thử lại sau!");
            default:
              throw new Error("Đăng ký thất bại, vui lòng thử lại!");
          }
        }

        console.log("Register successful");
        alert("Đăng ký thành công! Vui lòng đăng nhập.");
        setMode("login");

        setRegisterForm({
          tenDangNhap: "",
          email: "",
          matKhau: "",
          nhapLai: "",
        });

      } catch (err) {
        console.error("Lỗi đăng ký:", err);
        alert(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    const getTitle = () => {
      switch (mode) {
        case "login":
          return "Chào mừng trở lại";
        case "forgot":
          return "Khôi phục tài khoản";
        case "newPassword":
          return "Đặt mật khẩu mới";
        case "otp":
          return "Xác thực OTP";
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
        case "newPassword":
          return "Tạo mật khẩu mới cho tài khoản";
        case "otp":
          return "Nhập mã 6 số đã được gửi về email";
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
        case "newPassword":
          return Lock;
        case "otp":
          return KeyRound;
        case "register":
          return Sparkles;
        default:
          return Heart;
      }
    };

    const formatTime = (seconds) => {
      const mins = Math.floor(seconds / 60);
      const secs = seconds % 60;
      return `${mins}:${secs.toString().padStart(2, "0")}`;
    };

    const TitleIcon = getIcon();

    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 dark:from-gray-900 dark:via-indigo-900 dark:to-purple-900 flex items-center justify-center p-4 relative overflow-hidden">
        {/* Background Animation */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className={`absolute w-2 h-2 bg-white/20 rounded-full animate-float ${mounted ? "opacity-100" : "opacity-0"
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
          className={`relative w-full max-w-md transform transition-all duration-1000 ${mounted ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
        >
          <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 dark:border-gray-700/50 overflow-hidden">
            {/* Header */}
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

                {/* Progress indicator for password recovery flow - Đã đổi thứ tự */}
                {(mode === "forgot" || mode === "newPassword" || mode === "otp") && (
                  <div className="flex justify-center mt-6 space-x-2">
                    {["forgot", "newPassword", "otp"].map((step, index) => (
                      <div
                        key={step}
                        className={`w-8 h-1 rounded-full transition-all duration-500 ${["forgot", "newPassword", "otp"].indexOf(mode) >= index
                          ? "bg-white"
                          : "bg-white/30"
                          }`}

                      />
                    ))}
                  </div>
                )}

                {(mode === "login" || mode === "register") && (
                  <div className="w-16 h-1 bg-white/30 rounded-full mx-auto mt-4 animate-pulse"></div>
                )}
              </div>
            </div>

            {/* Form Content */}
            <div className="p-8">
              {/* Login Form */}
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
                    className="w-full py-4 rounded-2xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition flex justify-center items-center gap-2"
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

              {/* Forgot Password Form */}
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
                    autoComplete="username"
                  />
                  <InputField
                    type="email"
                    placeholder="Email khôi phục"
                    value={resetForm.email}
                    onChange={(e) =>
                      setResetForm({ ...resetForm, email: e.target.value })
                    }
                    icon={Mail}
                    autoComplete="email"
                  />
                  <div className="flex gap-4">
                    <button
                      onClick={() => setMode("login")}
                      className="flex-1 py-4 rounded-2xl bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold flex justify-center items-center gap-2 transition-all duration-300"
                    >
                      <ArrowLeft size={18} /> Quay lại
                    </button>
                    <button
                      onClick={handleSendOTP}
                      disabled={isLoading}
                      className="flex-1 py-4 rounded-2xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2 transition-all duration-300"
                    >
                      {isLoading ? (
                        <LoadingSpinner />
                      ) : (
                        <>
                          <Send size={18} /> Tiếp tục
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {/* New Password Form - Bây giờ là bước thứ 2 */}
              {mode === "newPassword" && (
                <div className="space-y-6">
                  <div className="text-center mb-6">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full mb-4">
                      <Lock className="w-8 h-8 text-blue-600" />
                    </div>
                    <p className="text-gray-600 dark:text-gray-400">
                      Tạo mật khẩu mới cho tài khoản <br />
                      <span className="font-semibold text-indigo-600">
                        {resetForm.tenDangNhap}
                      </span>
                    </p>
                  </div>

                  <InputField
                    type={showNewPassword ? "text" : "password"}
                    placeholder="Mật khẩu mới (tối thiểu 6 ký tự)"
                    value={passwordForm.matKhauMoi}
                    onChange={(e) =>
                      setPasswordForm({
                        ...passwordForm,
                        matKhauMoi: e.target.value,
                      })
                    }
                    icon={Lock}
                    showToggle={true}
                    onToggleShow={() => setShowNewPassword(!showNewPassword)}
                    autoComplete="new-password"
                  />


                  {/* <InputField */}

                
                  {/* <InputField
                >>>>>>> d8c2a8a703138bddbeae4d70f79c3d28a9c56927
                                  type={showConfirmNewPassword ? "text" : "password"}
                                  placeholder="Xác nhận mật khẩu mới"
                                  value={passwordForm.xacNhanMatKhau}
                                  onChange={(e) =>
                                    setPasswordForm({
                                      ...passwordForm,
                                      xacNhanMatKhau: e.target.value,
                                    })
                                  }
                                  icon={Lock}
                                  showToggle={true}
                                  onToggleShow={() => setShowConfirmNewPassword(!showConfirmNewPassword)}
                                  autoComplete="new-password"
                                /> */}

                  <InputField
                    type={showConfirmNewPassword ? "text" : "password"}
                    placeholder="Xác nhận mật khẩu mới"
                    value={passwordForm.xacNhanMatKhau}
                    onChange={(e) =>
                      setPasswordForm({
                        ...passwordForm,
                        xacNhanMatKhau: e.target.value,
                      })
                    }
                    icon={Lock}
                    showToggle={true}
                    onToggleShow={() =>
                      setShowConfirmNewPassword(!showConfirmNewPassword)
                    }
                    autoComplete="new-password"
                  />
                
                  <button
                    onClick={handleResetPassword}
                    disabled={isLoading}
                    className="w-full py-4 rounded-2xl bg-green-600 text-white font-semibold hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition flex justify-center items-center gap-2"
                  >
                    {isLoading ? (
                      <LoadingSpinner />
                    ) : (
                      <>
                        <CheckCircle size={20} /> Đặt lại mật khẩu
                      </>
                    )}
                  </button>



                  <div className="flex gap-4">
                    <button
                      onClick={() => setMode("forgot")}
                      className="flex-1 py-4 rounded-2xl bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold flex justify-center items-center gap-2 transition-all duration-300"
                    >
                      <ArrowLeft size={18} /> Quay lại
                    </button>
                    <button
                      onClick={handleSetNewPassword}
                      disabled={isLoading}
                      className="flex-1 py-4 rounded-2xl bg-blue-600 text-white font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2 transition-all duration-300"
                    >
                      {isLoading ? (
                        <LoadingSpinner />
                      ) : (
                        <>
                          <Send size={18} /> Xác thực
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {/* OTP Verification - Bây giờ là bước thứ 3 */}
              {mode === "otp" && (
                <div className="space-y-6">
                  <div className="text-center mb-6">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full mb-4">
                      <KeyRound className="w-8 h-8 text-green-600" />
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 mb-2">
                      Mã OTP đã được gửi tới email:
                    </p>
                    <p className="font-semibold text-indigo-600 dark:text-indigo-400">
                      {resetForm.email}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <OTPInput
                      value={otpForm.otp}
                      onChange={(value) => setOtpForm({ otp: value })}
                      length={6}
                    />

                    {countdown > 0 && (
                      <div className="text-sm text-gray-500 dark:text-gray-400 flex items-center justify-center gap-2">
                        <Clock size={16} />
                        Mã hết hạn sau:{" "}
                        <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                          {formatTime(countdown)}
                        </span>
                      </div>
                    )}

                    <div className="flex gap-4">
                      <button
                        onClick={() => setMode("newPassword")}
                        className="flex-1 py-4 rounded-2xl bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold flex justify-center items-center gap-2 transition-all duration-300"
                      >
                        <ArrowLeft size={18} /> Quay lại
                      </button>
                      <button
                        onClick={handleVerifyOTP}
                        disabled={isLoading}
                        className="flex-1 py-4 rounded-2xl bg-green-600 text-white font-semibold hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2 transition-all duration-300"
                      >
                        {isLoading ? (
                          <LoadingSpinner />
                        ) : (
                          <>
                            <CheckCircle size={18} /> Xác nhận
                          </>
                        )}
                      </button>
                    </div>

                    <div className="text-center">
                      <button
                        onClick={handleResendOTP}
                        disabled={countdown > 0 || isLoading}
                        className="text-indigo-600 hover:underline flex items-center justify-center gap-1 mx-auto mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <RefreshCw size={16} /> Gửi lại mã OTP
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Register Form */}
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
                    autoComplete="username"
                  />
                  <InputField
                    type="email"
                    placeholder="Email"
                    value={registerForm.email}
                    onChange={(e) =>
                      setRegisterForm({
                        ...registerForm,
                        email: e.target.value,
                      })
                    }
                    icon={Mail}
                    autoComplete="email"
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
                    autoComplete="new-password"
                  />
                  <InputField
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Nhập lại mật khẩu"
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
                    autoComplete="new-password"
                  />

                  <div className="flex gap-4">
                    <button
                      onClick={() => setMode("login")}
                      className="flex-1 py-4 rounded-2xl bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold flex justify-center items-center gap-2 transition-all duration-300"
                    >
                      <ArrowLeft size={18} /> Quay lại
                    </button>
                    <button
                      onClick={handleRegister}
                      disabled={isLoading}
                      className="flex-1 py-4 rounded-2xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2 transition-all duration-300"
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
        </div>
      </div>
    );
  };
}

export default DangNhap;
