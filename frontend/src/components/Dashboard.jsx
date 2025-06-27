import React, { useContext, useEffect, useState } from 'react';
import { AppContext } from '../context/AppContext';

const Dashboard = () => {
  const { phongTro, khachTro, thanhToan } = useContext(AppContext);

  const [soPhong, setSoPhong] = useState(0);
  const [phongDangThue, setPhongDangThue] = useState(0);
  const [tongKhach, setTongKhach] = useState(0);
  const [doanhThu, setDoanhThu] = useState(0);

  useEffect(() => {
    setSoPhong(phongTro.length);
    setPhongDangThue(phongTro.filter(p => p.trangThai === 'Đang thuê').length);
    setTongKhach(khachTro.length);
    const tong = thanhToan
      .filter(t => t.trangThai === 'Đã thanh toán')
      .reduce((acc, curr) => acc + parseFloat(curr.tongTien || 0), 0);
    setDoanhThu(tong);
  }, [phongTro, khachTro, thanhToan]);

  const card = (title, value, iconClass, color) => (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-8">
      <div className="flex items-center">
        <div className={`p-4 rounded-full bg-${color}-100 dark:bg-${color}-900/20 text-${color}-600 dark:text-${color}-400`}>
          <i className={`${iconClass} text-3xl`}></i>
        </div>
        <div className="ml-6">
          <h3 className="text-base font-medium text-gray-500 dark:text-gray-400">{title}</h3>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">{value}</p>
        </div>
      </div>
    </div>
  );

  return (
    <section className="fade-in px-6 py-10 max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Tổng quan hệ thống</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {card('Tổng số phòng', soPhong, 'fas fa-door-open', 'primary')}
        {card('Phòng đang thuê', phongDangThue, 'fas fa-key', 'green')}
        {card('Tổng khách trọ', tongKhach, 'fas fa-users', 'yellow')}
        {card('Doanh thu đã thu', `${doanhThu.toLocaleString()} đ`, 'fas fa-dollar-sign', 'purple')}
      </div>
    </section>
  );
};

export default Dashboard;
