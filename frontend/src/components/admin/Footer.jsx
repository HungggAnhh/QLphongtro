import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 mt-auto py-6">
      <div className="max-w-7xl mx-auto px-4 text-center text-base text-gray-700 dark:text-gray-300">
        © {new Date().getFullYear()} <span className="font-semibold text-primary-600 dark:text-primary-400">Hệ thống Quản lý Nhà trọ</span><br />
        Được phát triển bởi <span className="font-medium">Hùng Anh & Hữu Toàn</span>.
      </div>
    </footer>
  );
};

export default Footer;
