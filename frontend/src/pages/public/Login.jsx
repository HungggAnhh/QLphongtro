import React, { useState } from "react";
import { Eye, EyeOff, Mail, Lock, User, AlertCircle, CheckCircle, Phone, UserCheck } from "lucide-react";

const Login = () => {
  const [currentPage, setCurrentPage] = useState('login'); // login, register, forgot
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    fullName: "",
    phone: ""
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [loginSuccess, setLoginSuccess] = useState(false);
  const [resetEmailSent, setResetEmailSent] = useState(false);

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email) {
      newErrors.email = "Email là bắt buộc";
    } else if (!validateEmail(formData.email)) {
      newErrors.email = "Email không hợp lệ";
    }

    if (currentPage !== 'forgot') {
      if (!formData.password) {
        newErrors.password = "Mật khẩu là bắt buộc";
      } else if (formData.password.length < 6) {
        newErrors.password = "Mật khẩu phải có ít nhất 6 ký tự";
      }
    }

    if (currentPage === 'register') {
      if (!formData.fullName) {
        newErrors.fullName = "Họ tên là bắt buộc";
      }

      if (!formData.phone) {
        newErrors.phone = "Số điện thoại là bắt buộc";
      } else if (!/^[0-9]{10,11}$/.test(formData.phone)) {
        newErrors.phone = "Số điện thoại không hợp lệ";
      }

      if (!formData.confirmPassword) {
        newErrors.confirmPassword = "Xác nhận mật khẩu là bắt buộc";
      } else if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = "Mật khẩu xác nhận không khớp";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ""
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsLoading(true);
    
    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      if (currentPage === 'forgot') {
        setResetEmailSent(true);
      } else {
        setLoginSuccess(true);
        console.log(`${currentPage} thành công:`, formData);
      }
    } catch (error) {
      setErrors({ general: `${currentPage === 'login' ? 'Đăng nhập' : currentPage === 'register' ? 'Đăng ký' : 'Gửi email'} thất bại. Vui lòng thử lại.` });
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      email: "",
      password: "",
      confirmPassword: "",
      fullName: "",
      phone: ""
    });
    setErrors({});
    setLoginSuccess(false);
    setResetEmailSent(false);
  };

  const switchPage = (page) => {
    setCurrentPage(page);
    resetForm();
  };

  if (loginSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md text-center">
          <div className="mb-6">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              {currentPage === 'login' ? 'Đăng nhập thành công!' : 'Đăng ký thành công!'}
            </h2>
            <p className="text-gray-600">
              {currentPage === 'login' ? 'Chào mừng bạn trở lại' : 'Tài khoản của bạn đã được tạo thành công'}
            </p>
          </div>
          <button 
            onClick={() => setLoginSuccess(false)}
            className="w-full bg-green-500 text-white py-3 rounded-xl font-semibold hover:bg-green-600 transition-all duration-200"
          >
            Tiếp tục
          </button>
        </div>
      </div>
    );
  }

  if (resetEmailSent) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md text-center">
          <div className="mb-6">
            <Mail className="w-16 h-16 text-blue-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Email đã được gửi!</h2>
            <p className="text-gray-600 mb-4">
              Chúng tôi đã gửi link đặt lại mật khẩu đến email của bạn.
            </p>
            <p className="text-sm text-gray-500">
              Vui lòng kiểm tra hộp thư đến và spam
            </p>
          </div>
          <div className="space-y-3">
            <button 
              onClick={() => setResetEmailSent(false)}
              className="w-full bg-blue-500 text-white py-3 rounded-xl font-semibold hover:bg-blue-600 transition-all duration-200"
            >
              Gửi lại email
            </button>
            <button 
              onClick={() => switchPage('login')}
              className="w-full bg-gray-100 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-all duration-200"
            >
              Quay lại đăng nhập
            </button>
          </div>
        </div>
      </div>
    );
  }

  const getPageConfig = () => {
    switch (currentPage) {
      case 'register':
        return {
          title: 'Đăng ký',
          subtitle: 'Tạo tài khoản mới',
          icon: UserCheck,
          buttonText: 'Đăng ký',
          loadingText: 'Đang đăng ký...'
        };
      case 'forgot':
        return {
          title: 'Quên mật khẩu',
          subtitle: 'Nhập email để đặt lại mật khẩu',
          icon: Mail,
          buttonText: 'Gửi email đặt lại',
          loadingText: 'Đang gửi...'
        };
      default:
        return {
          title: 'Đăng nhập',
          subtitle: 'Chào mừng bạn trở lại!',
          icon: User,
          buttonText: 'Đăng nhập',
          loadingText: 'Đang đăng nhập...'
        };
    }
  };

  const config = getPageConfig();
  const IconComponent = config.icon;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4">
      <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl w-full max-w-md border border-white/20">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <IconComponent className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
            {config.title}
          </h2>
          <p className="text-gray-600">{config.subtitle}</p>
        </div>

        {/* Error message */}
        {errors.general && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
            <p className="text-red-700 text-sm">{errors.general}</p>
          </div>
        )}

        <div className="space-y-6">
          {/* Full Name Field - Only for Register */}
          {currentPage === 'register' && (
            <div>
              <label className="block text-gray-700 font-medium mb-2">Họ tên</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <User className="w-5 h-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  className={`w-full pl-12 pr-4 py-3 border rounded-xl focus:outline-none focus:ring-2 transition-all duration-200 ${
                    errors.fullName 
                      ? 'border-red-300 focus:ring-red-400 bg-red-50' 
                      : 'border-gray-300 focus:ring-blue-400 focus:border-blue-400'
                  }`}
                  placeholder="Nguyễn Văn A"
                />
              </div>
              {errors.fullName && (
                <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" />
                  {errors.fullName}
                </p>
              )}
            </div>
          )}

          {/* Email Field */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">Email</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Mail className="w-5 h-5 text-gray-400" />
              </div>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className={`w-full pl-12 pr-4 py-3 border rounded-xl focus:outline-none focus:ring-2 transition-all duration-200 ${
                  errors.email 
                    ? 'border-red-300 focus:ring-red-400 bg-red-50' 
                    : 'border-gray-300 focus:ring-blue-400 focus:border-blue-400'
                }`}
                placeholder="your@example.com"
              />
            </div>
            {errors.email && (
              <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                <AlertCircle className="w-4 h-4" />
                {errors.email}
              </p>
            )}
          </div>

          {/* Phone Field - Only for Register */}
          {currentPage === 'register' && (
            <div>
              <label className="block text-gray-700 font-medium mb-2">Số điện thoại</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Phone className="w-5 h-5 text-gray-400" />
                </div>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className={`w-full pl-12 pr-4 py-3 border rounded-xl focus:outline-none focus:ring-2 transition-all duration-200 ${
                    errors.phone 
                      ? 'border-red-300 focus:ring-red-400 bg-red-50' 
                      : 'border-gray-300 focus:ring-blue-400 focus:border-blue-400'
                  }`}
                  placeholder="0123456789"
                />
              </div>
              {errors.phone && (
                <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" />
                  {errors.phone}
                </p>
              )}
            </div>
          )}

          {/* Password Field - Not for Forgot */}
          {currentPage !== 'forgot' && (
            <div>
              <label className="block text-gray-700 font-medium mb-2">Mật khẩu</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className="w-5 h-5 text-gray-400" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className={`w-full pl-12 pr-12 py-3 border rounded-xl focus:outline-none focus:ring-2 transition-all duration-200 ${
                    errors.password 
                      ? 'border-red-300 focus:ring-red-400 bg-red-50' 
                      : 'border-gray-300 focus:ring-blue-400 focus:border-blue-400'
                  }`}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center hover:text-blue-600 transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5 text-gray-400" />
                  ) : (
                    <Eye className="w-5 h-5 text-gray-400" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" />
                  {errors.password}
                </p>
              )}
            </div>
          )}

          {/* Confirm Password Field - Only for Register */}
          {currentPage === 'register' && (
            <div>
              <label className="block text-gray-700 font-medium mb-2">Xác nhận mật khẩu</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className="w-5 h-5 text-gray-400" />
                </div>
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  className={`w-full pl-12 pr-12 py-3 border rounded-xl focus:outline-none focus:ring-2 transition-all duration-200 ${
                    errors.confirmPassword 
                      ? 'border-red-300 focus:ring-red-400 bg-red-50' 
                      : 'border-gray-300 focus:ring-blue-400 focus:border-blue-400'
                  }`}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center hover:text-blue-600 transition-colors"
                >
                  {showConfirmPassword ? (
                    <EyeOff className="w-5 h-5 text-gray-400" />
                  ) : (
                    <Eye className="w-5 h-5 text-gray-400" />
                  )}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" />
                  {errors.confirmPassword}
                </p>
              )}
            </div>
          )}

          {/* Remember me & Forgot password - Only for Login */}
          {currentPage === 'login' && (
            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="ml-2 text-sm text-gray-600">Ghi nhớ đăng nhập</span>
              </label>
              <button 
                onClick={() => switchPage('forgot')}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                Quên mật khẩu?
              </button>
            </div>
          )}

          {/* Terms & Conditions - Only for Register */}
          {currentPage === 'register' && (
            <div className="flex items-center">
              <input
                type="checkbox"
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <span className="ml-2 text-sm text-gray-600">
                Tôi đồng ý với{' '}
                <button className="text-blue-600 hover:text-blue-700 font-medium">
                  Điều khoản dịch vụ
                </button>
                {' '}và{' '}
                <button className="text-blue-600 hover:text-blue-700 font-medium">
                  Chính sách bảo mật
                </button>
              </span>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            onClick={handleSubmit}
            className={`w-full py-3 rounded-xl font-semibold transition-all duration-200 ${
              isLoading
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 transform hover:scale-105'
            } text-white shadow-lg`}
          >
            {isLoading ? (
              <div className="flex items-center justify-center gap-2">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                {config.loadingText}
              </div>
            ) : (
              config.buttonText
            )}
          </button>

          {/* Back to Login - For Forgot Password */}
          {currentPage === 'forgot' && (
            <div className="text-center">
              <button 
                onClick={() => switchPage('login')}
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                ← Quay lại đăng nhập
              </button>
            </div>
          )}

          {/* Social Login - Only for Login and Register */}
          {currentPage !== 'forgot' && (
            <>
              {/* Divider */}
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-white text-gray-500">Hoặc</span>
                </div>
              </div>

              {/* Social Login Buttons */}
              <div className="space-y-3">
                <button
                  type="button"
                  className="w-full flex items-center justify-center gap-3 py-3 px-4 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path fill="#4285f4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34a853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#fbbc05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#ea4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  {currentPage === 'login' ? 'Đăng nhập với Google' : 'Đăng ký với Google'}
                </button>
                
                <button
                  type="button"
                  className="w-full flex items-center justify-center gap-3 py-3 px-4 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  <svg className="w-5 h-5" fill="#1877f2" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                  {currentPage === 'login' ? 'Đăng nhập với Facebook' : 'Đăng ký với Facebook'}
                </button>
              </div>
            </>
          )}

          {/* Page Switch Links */}
          <div className="text-center">
            {currentPage === 'login' ? (
              <p className="text-gray-600">
                Chưa có tài khoản?{' '}
                <button 
                  onClick={() => switchPage('register')}
                  className="text-blue-600 hover:text-blue-700 font-medium"
                >
                  Đăng ký ngay
                </button>
              </p>
            ) : currentPage === 'register' ? (
              <p className="text-gray-600">
                Đã có tài khoản?{' '}
                <button 
                  onClick={() => switchPage('login')}
                  className="text-blue-600 hover:text-blue-700 font-medium"
                >
                  Đăng nhập
                </button>
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;