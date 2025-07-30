import React from 'react';
import { Outlet } from 'react-router-dom';

const PublicLayout = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Bạn có thể đặt header chung nếu muốn, ví dụ: <Header /> */}
      <Outlet />
    </div>
  );
};

export default PublicLayout;
