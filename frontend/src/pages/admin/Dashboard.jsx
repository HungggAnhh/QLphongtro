import React, { useContext, useEffect, useState } from 'react';
import { Home, Key, Users, DollarSign, TrendingUp, Building } from 'lucide-react';
import { AppContext } from '../../context/AppContext';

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

  const cards = [
    {
      title: 'Tổng số phòng',
      value: soPhong,
      icon: Home,
      gradient: 'from-blue-500 to-blue-600',
      bgGradient: 'from-blue-50 to-blue-100',
      darkBgGradient: 'from-blue-900/20 to-blue-800/30',
      iconColor: 'text-blue-600',
      darkIconColor: 'dark:text-blue-400'
    },
    {
      title: 'Phòng đang thuê',
      value: phongDangThue,
      icon: Key,
      gradient: 'from-emerald-500 to-emerald-600',
      bgGradient: 'from-emerald-50 to-emerald-100',
      darkBgGradient: 'from-emerald-900/20 to-emerald-800/30',
      iconColor: 'text-emerald-600',
      darkIconColor: 'dark:text-emerald-400'
    },
    {
      title: 'Tổng khách trọ',
      value: tongKhach,
      icon: Users,
      gradient: 'from-amber-500 to-amber-600',
      bgGradient: 'from-amber-50 to-amber-100',
      darkBgGradient: 'from-amber-900/20 to-amber-800/30',
      iconColor: 'text-amber-600',
      darkIconColor: 'dark:text-amber-400'
    },
    {
      title: 'Doanh thu đã thu',
      value: `${doanhThu.toLocaleString()} đ`,
      icon: DollarSign,
      gradient: 'from-purple-500 to-purple-600',
      bgGradient: 'from-purple-50 to-purple-100',
      darkBgGradient: 'from-purple-900/20 to-purple-800/30',
      iconColor: 'text-purple-600',
      darkIconColor: 'dark:text-purple-400'
    }
  ];

  return (
    <section className="fade-in px-6 py-10 max-w-7xl mx-auto">
      {/* Header Section */}
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600">
            <Building className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
            Tổng quan hệ thống
          </h2>
        </div>
        <p className="text-gray-600 dark:text-gray-400 text-lg">
          Theo dõi và quản lý thông tin tổng quan về nhà trọ của bạn
        </p>
      </div>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {cards.map((card, index) => {
          const Icon = card.icon;
          return (
            <div
              key={index}
              className={`group relative overflow-hidden bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 dark:border-gray-700 hover:border-transparent hover:ring-2 hover:ring-offset-2 hover:ring-offset-white dark:hover:ring-offset-gray-900`}
              style={{
                '--hover-gradient': `linear-gradient(135deg, var(--tw-gradient-stops))`,
              }}
            >
              {/* Hover Border Effect - moved to pseudo-element */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${card.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10`} />
              
              {/* Background Pattern */}
              <div className="absolute inset-0 bg-gradient-to-br opacity-5 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none" 
                   style={{backgroundImage: `radial-gradient(circle at 50% 50%, currentColor 1px, transparent 1px)`, backgroundSize: '20px 20px'}} />
              
              {/* Content */}
              <div className="relative p-6 z-10">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-2xl bg-gradient-to-br ${card.bgGradient} dark:bg-gradient-to-br ${card.darkBgGradient} group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`w-6 h-6 ${card.iconColor} ${card.darkIconColor}`} />
                  </div>
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <TrendingUp className="w-4 h-4 text-green-500" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                    {card.title}
                  </h3>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white group-hover:scale-105 transition-transform duration-300">
                    {card.value}
                  </p>
                </div>

                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 w-20 h-20 rounded-full bg-gradient-to-br opacity-5 group-hover:opacity-10 transition-opacity duration-300 transform translate-x-8 -translate-y-8 pointer-events-none" 
                     style={{background: `linear-gradient(135deg, ${card.gradient.replace('from-', '').replace('to-', ', ')})`}} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Additional Info Section */}
      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-2xl p-10 border border-indigo-100 dark:border-indigo-800">
        <div className="flex items-center gap-4 mb-4">
          <TrendingUp className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
          <h3 className="text-2xl font-semibold text-indigo-900 dark:text-indigo-100">
            Thống kê nhanh
          </h3>
        </div>
        <div className="grid grid-cols-3 md:grid-cols-3 gap-6 text-base">
          <div className="text-gray-700 dark:text-gray-300">
            <span className="font-medium">Tỷ lệ lấp đầy:</span> {soPhong > 0 ? ((phongDangThue / soPhong) * 100).toFixed(1) : 0}%
          </div>
          <div className="text-gray-700 dark:text-gray-300">
            <span className="font-medium">Phòng trống:</span> {soPhong - phongDangThue} phòng
          </div>
          <div className="text-gray-700 dark:text-gray-300">
            <span className="font-medium">Trung bình khách/phòng:</span> {phongDangThue > 0 ? (tongKhach / phongDangThue).toFixed(1) : 0}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;