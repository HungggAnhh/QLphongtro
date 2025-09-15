// src/layouts/PublicLayout.jsx
import React, { useEffect } from "react";
import { Outlet, Link } from "react-router-dom";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  UserButton,
  useUser,
} from "@clerk/clerk-react";

const PublicLayout = () => {
  const { user, isLoaded, isSignedIn } = useUser();

  // Helper: check role ADMIN từ Clerk
  const isAdmin = (u) => {
    const role =
      u?.publicMetadata?.role ||
      u?.unsafeMetadata?.role || // fallback nếu bạn set role ở unsafeMetadata
      "";
    return String(role).toUpperCase() === "ADMIN";
  };

  // Đồng bộ role -> localStorage để các chỗ khác có thể kiểm tra nhanh
  useEffect(() => {
    if (!isLoaded) return;
    if (isSignedIn && isAdmin(user)) {
      localStorage.setItem("role", "ADMIN");
    } else {
      localStorage.removeItem("role");
    }
  }, [isLoaded, isSignedIn, user]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
      {/* Header với gradient và glass effect */}
      <header className="sticky top-0 z-50 backdrop-blur-lg bg-gradient-to-r from-blue-600/95 to-purple-600/95 shadow-lg border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo Section */}
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-white/30 to-white/10 rounded-xl flex items-center justify-center backdrop-blur-sm border border-white/30">
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2"
                  />
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">TrọTốt.net</h1>
                <p className="text-xs text-blue-100 hidden sm:block">
                  Tìm phòng trọ hoàn hảo
                </p>
              </div>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <Link
                to="/"
                className="text-white/90 hover:text-white font-medium transition-colors duration-200 hover:underline underline-offset-4"
              >
                Trang chủ
              </Link>

              {/* Chỉ hiện với ADMIN */}
              <SignedIn>
                {isAdmin(user) && (
                  <Link
                    to="/admin"
                    className="text-white/90 hover:text-white font-semibold transition-colors duration-200 inline-flex items-center gap-2"
                    title="Vào bảng điều khiển quản trị"
                  >
                    <span className="px-2 py-0.5 rounded-md text-xs font-bold bg-yellow-300/90 text-gray-900">
                      ADMIN
                    </span>
                    Quản trị
                  </Link>
                )}
              </SignedIn>
            </nav>

            {/* Auth Section */}
            <div className="flex items-center space-x-3">
              <SignedOut>
                <SignInButton mode="modal">
                  <button className="group relative px-6 py-2.5 bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg text-white font-medium hover:bg-white/30 transition-all duration-200 hover:scale-105 hover:shadow-lg">
                    <span className="flex items-center space-x-2">
                      <svg
                        className="w-4 h-4 group-hover:rotate-12 transition-transform duration-200"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"
                        />
                      </svg>
                      <span>Đăng nhập</span>
                    </span>
                  </button>
                </SignInButton>
              </SignedOut>

              <SignedIn>
                <div className="flex items-center space-x-3">
                  <div className="hidden sm:block">
                    <div className="text-right">
                      <p className="text-sm text-white font-medium">
                        Chào mừng trở lại!
                      </p>
                      <p className="text-xs text-blue-100">Quản lý tài khoản</p>
                    </div>
                  </div>

                  {/* Chip role ADMIN nhỏ cạnh avatar nếu có */}
                  {isAdmin(user) && (
                    <span className="hidden sm:inline px-2 py-0.5 text-xs font-bold rounded-md bg-yellow-300/90 text-gray-900">
                      ADMIN
                    </span>
                  )}

                  <div className="relative">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full flex items-center justify-center p-1">
                      <UserButton
                        appearance={{
                          elements: {
                            userButtonAvatarBox:
                              "w-full h-full rounded-full border-2 border-white/50 hover:border-white transition-colors duration-200",
                            userButtonPopoverCard:
                              "bg-white/95 backdrop-blur-lg border border-gray-200",
                            userButtonPopoverActionButton: "hover:bg-blue-50",
                          },
                        }}
                      />
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 border-2 border-white rounded-full animate-pulse"></div>
                  </div>
                </div>
              </SignedIn>
            </div>
          </div>
        </div>

        {/* Mobile quick menu */}
        <div className="md:hidden px-4 pb-3">
          <div className="flex justify-center space-x-6">
            <Link
              to="/"
              className="text-white/90 hover:text-white text-sm font-medium"
            >
              Trang chủ
            </Link>
            <a
              href="/tim-phong"
              className="text-white/90 hover:text-white text-sm font-medium"
            >
              Tìm phòng
            </a>
            <a
              href="/lien-he"
              className="text-white/90 hover:text-white text-sm font-medium"
            >
              Liên hệ
            </a>

            {/* Nút quản trị cho ADMIN (mobile) */}
            <SignedIn>
              {isAdmin(user) && (
                <Link
                  to="/admin"
                  className="text-white/90 hover:text-white text-sm font-semibold"
                >
                  Quản trị
                </Link>
              )}
            </SignedIn>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative">
        <Outlet />
      </main>

      {/* Scroll to top */}
      <div className="fixed bottom-8 right-8 z-40">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-110 flex items-center justify-center"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default PublicLayout;
