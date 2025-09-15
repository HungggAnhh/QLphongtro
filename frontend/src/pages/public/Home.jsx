// src/pages/public/Home.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import { fetchAllBaiDang } from "../../data/BaiDangService";
import ChatWidget from "../../components/ChatWidget";
import AllProduct from "../../data/Allproduct";
import { useEffect } from "react";
import {
  FaMapMarkerAlt,
  FaTag,
  FaStar,
  FaRulerCombined,
  FaHome,
  FaSearch,
  FaHeart,
  FaEye,
  FaWifi,
  FaParking,
  FaSnowflake,
  FaTv,
  FaBed,
  FaBath,
  FaArrowRight,
  FaSpinner
} from "react-icons/fa";

const Home = () => {
  const [showAll, setShowAll] = useState(false);
  const [searchKeyword, setSearchKeyword] = useState("");
  const [baiDangList, setBaiDangList] = useState([])
  const [allProduc, setAllProduct] = useState([]);

  // Giữ nguyên useEffect gốc
  // useEffect(() => {
  //   fetchAllBaiDang()
  //     .then((data) => {
  //       console.log("API /all-product trả về:", data);

  //       // Ép kiểu array
  //       if (Array.isArray(data)) {
  //         setBaiDangList(data);
  //       } else if (data?.content && Array.isArray(data.content)) {
  //         setBaiDangList(data.content);
  //       } else {
  //         setBaiDangList([]); // fallback
  //       }
  //     })
  //     .catch((error) => {
  //       console.error("Lỗi tải bài đăng:", error);
  //       setBaiDangList([]); // fallback khi lỗi
  //     });
  // }, []);
useEffect(() => {
  fetchAllBaiDang()
    .then((data) => {
      console.log("API /all-product trả về:", data);

      let backendData = [];

      if (Array.isArray(data)) {
        backendData = data;
      } else if (data?.content && Array.isArray(data.content)) {
        backendData = data.content;
      }

      // Merge dữ liệu cứng + dữ liệu backend
      setBaiDangList([...AllProduct, ...backendData]);
    })
    .catch((error) => {
      console.error("Lỗi tải bài đăng:", error);

      // Nếu API fail thì fallback chỉ có dữ liệu cứng
      setBaiDangList(AllProduct);
    });
}, []);

  // Giữ nguyên logic filter gốc
  const filteredRooms = Array.isArray(baiDangList)
    ? baiDangList.filter((room) => {
        const keyword = searchKeyword.toLowerCase();
        return (
          (room.tenPhong || room.title || "").toLowerCase().includes(keyword) ||
          (room.diaChi || room.location || "").toLowerCase().includes(keyword) ||
          (room.moTa || room.description || "").toLowerCase().includes(keyword) ||
          (room.kichThuoc || room.area || "").toLowerCase().includes(keyword)
        );
      })
    : [];
  
  // Giữ nguyên logic hiển thị
  const roomsToDisplay = showAll ? filteredRooms : filteredRooms.slice(0, 3);

  return (
    <div className="bg-gradient-to-br from-slate-50 to-blue-50 min-h-screen">
      {/* Enhanced Hero Section */}
      <section className="relative bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 text-white py-24 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white opacity-5 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-yellow-300 opacity-5 rounded-full blur-3xl animate-pulse"></div>
        </div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
            Tìm Phòng Trọ <span className="text-yellow-300">Hoàn Hảo</span>
          </h1>
          <p className="text-xl md:text-2xl mb-12 opacity-90 max-w-3xl mx-auto leading-relaxed">
            Khám phá những phòng trọ chất lượng, giá tốt tại TP.HCM
          </p>
          
          {/* Enhanced Search */}
          <div className="max-w-2xl mx-auto">
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-2 shadow-2xl">
              <div className="flex bg-white rounded-xl overflow-hidden">
                <div className="flex-1 relative">
                  <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Tìm kiếm theo khu vực..."
                    className="w-full pl-12 pr-4 py-4 text-gray-700 focus:outline-none bg-transparent"
                    value={searchKeyword}
                    onChange={(e) => setSearchKeyword(e.target.value)}
                  />
                </div>
                <button className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-8 py-4 hover:from-yellow-600 hover:to-orange-600 transition-all duration-300 font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105">
                  <FaSearch className="inline mr-2" />
                  Tìm kiếm
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Stats Section */}
      <section className="py-16 -mt-8 relative z-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 group">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <FaHome className="text-blue-600 text-2xl" />
              </div>
              <div className="text-4xl font-black text-blue-600 mb-2">500+</div>
              <div className="text-gray-600 font-medium">Phòng trọ</div>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 group">
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <FaStar className="text-green-600 text-2xl" />
              </div>
              <div className="text-4xl font-black text-green-600 mb-2">1000+</div>
              <div className="text-gray-600 font-medium">Khách hàng hài lòng</div>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 group">
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <FaHeart className="text-purple-600 text-2xl" />
              </div>
              <div className="text-4xl font-black text-purple-600 mb-2">24/7</div>
              <div className="text-gray-600 font-medium">Hỗ trợ khách hàng</div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Room Listings - Giữ nguyên logic gốc */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-black text-gray-800 mb-6">
            Phòng trọ <span className="text-blue-600">nổi bật</span>
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-lg leading-relaxed">
            Những phòng trọ được đánh giá cao nhất, với đầy đủ tiện nghi và vị trí thuận lợi
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {roomsToDisplay.map((room) => (
            <Link
              to={`/product/${room.id}`}
              key={room.id}
              className="group block transform transition-all duration-300 hover:-translate-y-2"
            >
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300">
                <div className="relative overflow-hidden">
                  <img
                    src={room.thumbnail}
                    alt={room.title}
                    className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  {/* Price badge */}
                  <div className="absolute bottom-4 left-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                    <FaTag className="inline mr-1" /> {room.price}
                  </div>
                  
                  {/* Rating badge */}
                  <div className="absolute top-4 right-4 bg-yellow-400 text-white px-3 py-2 rounded-full text-sm font-bold shadow-lg">
                    <FaStar className="inline mr-1" /> {room.rating}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="font-black text-xl mb-3 text-gray-800 group-hover:text-blue-600 transition-colors line-clamp-2">
                    {room.title}
                  </h3>
                  
                  <div className="flex items-start text-gray-600 mb-4">
                    <FaMapMarkerAlt className="text-red-500 mr-2 mt-1 flex-shrink-0" />
                    <span className="text-sm leading-relaxed">
                      {room.location}
                    </span>
                  </div>
                  
                  <div className="flex flex-wrap gap-3 mb-4">
                    <div className="flex items-center bg-blue-50 px-3 py-2 rounded-lg text-sm text-blue-700 font-medium">
                      <FaRulerCombined className="mr-2" />
                      <span>{room.area}</span>
                    </div>
                    <div className="flex items-center bg-green-50 px-3 py-2 rounded-lg text-sm text-green-700 font-medium">
                      <FaHome className="mr-2" />
                      <span>Phòng khép kín</span>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 text-sm line-clamp-2 mb-4 leading-relaxed">
                    {room.description}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-blue-600 font-bold text-sm group-hover:text-blue-700 flex items-center">
                      Xem chi tiết
                      <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                    </span>
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center group-hover:bg-blue-200 transition-colors group-hover:scale-110 transform duration-300">
                      <FaHome className="text-blue-600 text-sm" />
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Enhanced Toggle Button - Giữ nguyên chức năng */}
        <div className="text-center mt-12">
          <button
            onClick={() => setShowAll(!showAll)}
            className="group inline-flex items-center bg-gradient-to-r from-blue-600 to-purple-600 text-white px-10 py-4 rounded-2xl font-bold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-2xl transform hover:scale-105"
          >
            <FaHome className="mr-3 group-hover:rotate-12 transition-transform duration-300" />
            {showAll ? "Thu gọn" : "Xem tất cả phòng trọ"}
            <FaArrowRight className="ml-3 group-hover:translate-x-1 transition-transform duration-300" />
          </button>
        </div>
      </section>

      {/* Enhanced Why Choose Us Section */}
      <section className="bg-gradient-to-br from-gray-900 to-blue-900 py-20 relative overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-32 h-32 bg-white opacity-5 rounded-full blur-2xl"></div>
          <div className="absolute bottom-20 right-20 w-48 h-48 bg-blue-300 opacity-5 rounded-full blur-2xl"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-black text-white mb-6">
              Tại sao chọn <span className="text-blue-400">chúng tôi?</span>
            </h2>
            <p className="text-blue-100 text-lg max-w-2xl mx-auto">
              Những lý du khiến bạn nên tin tưởng dịch vụ của chúng tôi
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-white/10 backdrop-blur-sm rounded-2xl hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-2 group">
              <div className="w-20 h-20 bg-blue-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <FaHome className="text-blue-400 text-3xl" />
              </div>
              <h3 className="font-black text-2xl mb-4 text-white group-hover:text-blue-300 transition-colors">
                Phòng trọ chất lượng
              </h3>
              <p className="text-blue-100 leading-relaxed">
                Tất cả phòng trọ đều được kiểm tra và đảm bảo chất lượng
              </p>
            </div>

            <div className="text-center p-8 bg-white/10 backdrop-blur-sm rounded-2xl hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-2 group">
              <div className="w-20 h-20 bg-green-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <FaTag className="text-green-400 text-3xl" />
              </div>
              <h3 className="font-black text-2xl mb-4 text-white group-hover:text-green-300 transition-colors">
                Giá cả hợp lý
              </h3>
              <p className="text-blue-100 leading-relaxed">
                Cam kết giá tốt nhất thị trường, không phí ẩn
              </p>
            </div>

            <div className="text-center p-8 bg-white/10 backdrop-blur-sm rounded-2xl hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-2 group">
              <div className="w-20 h-20 bg-purple-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <FaStar className="text-purple-400 text-3xl" />
              </div>
              <h3 className="font-black text-2xl mb-4 text-white group-hover:text-purple-300 transition-colors">
                Hỗ trợ tận tình
              </h3>
              <p className="text-blue-100 leading-relaxed">
                Đội ngũ tư vấn chuyên nghiệp, hỗ trợ 24/7
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Info Section */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-gray-800 mb-6">
              Liên Hệ <span className="text-blue-600">Với Chúng Tôi</span>
            </h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed">
              Cần hỗ trợ tìm phòng trọ hoặc có câu hỏi? Chúng tôi luôn sẵn sàng hỗ trợ bạn 24/7
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Phone */}
            <div className="text-center group">
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-2xl transform group-hover:scale-110 transition-all duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <h3 className="font-black text-xl text-gray-800 mb-3 group-hover:text-blue-600 transition-colors">
                Hotline
              </h3>
              <p className="text-blue-600 font-bold text-lg mb-2">0123 456 789</p>
              <p className="text-gray-500 text-sm">24/7 - Miễn phí tư vấn</p>
            </div>

            {/* Email */}
            <div className="text-center group">
              <div className="bg-gradient-to-br from-green-500 to-teal-600 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-2xl transform group-hover:scale-110 transition-all duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="font-black text-xl text-gray-800 mb-3 group-hover:text-green-600 transition-colors">
                Email
              </h3>
              <p className="text-green-600 font-bold text-lg mb-2">support@trottot.net</p>
              <p className="text-gray-500 text-sm">Phản hồi trong 24h</p>
            </div>

            {/* Address */}
            <div className="text-center group">
              <div className="bg-gradient-to-br from-orange-500 to-red-600 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-2xl transform group-hover:scale-110 transition-all duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="font-black text-xl text-gray-800 mb-3 group-hover:text-orange-600 transition-colors">
                Văn Phòng
              </h3>
              <p className="text-orange-600 font-bold text-lg mb-2">123 Nguyễn Văn Linh</p>
              <p className="text-gray-500 text-sm">Quận 7, TP.HCM</p>
            </div>

            {/* Working Hours */}
            <div className="text-center group">
              <div className="bg-gradient-to-br from-purple-500 to-pink-600 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-2xl transform group-hover:scale-110 transition-all duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-black text-xl text-gray-800 mb-3 group-hover:text-purple-600 transition-colors">
                Giờ Làm Việc
              </h3>
              <p className="text-purple-600 font-bold text-lg mb-2">8:00 - 22:00</p>
              <p className="text-gray-500 text-sm">Thứ 2 - Chủ nhật</p>
            </div>
          </div>

          {/* Social Media */}
          <div className="text-center mt-16">
            <h3 className="text-2xl font-black text-gray-800 mb-8">Theo Dõi Chúng Tôi</h3>
            <div className="flex justify-center space-x-6">
              <a href="#" className="group">
                <div className="w-14 h-14 bg-blue-600 rounded-xl flex items-center justify-center text-white hover:bg-blue-700 transform group-hover:scale-110 transition-all duration-300 shadow-lg group-hover:shadow-2xl">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M20 10C20 4.477 15.523 0 10 0S0 4.477 0 10c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V10h2.54V7.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V10h2.773l-.443 2.89h-2.33v6.988C16.343 19.128 20 14.991 20 10z" clipRule="evenodd" />
                  </svg>
                </div>
              </a>
              <a href="#" className="group">
                <div className="w-14 h-14 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center text-white hover:from-purple-600 hover:to-pink-600 transform group-hover:scale-110 transition-all duration-300 shadow-lg group-hover:shadow-2xl">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.024-.105-.949-.199-2.403.041-3.439.219-.937 1.404-5.965 1.404-5.965s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.747.099.12.112.225.085.347-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.748-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001.012.001z" />
                  </svg>
                </div>
              </a>
              <a href="#" className="group">
                <div className="w-14 h-14 bg-red-500 rounded-xl flex items-center justify-center text-white hover:bg-red-600 transform group-hover:scale-110 transition-all duration-300 shadow-lg group-hover:shadow-2xl">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                </div>
              </a>
              <a href="#" className="group">
                <div className="w-14 h-14 bg-blue-400 rounded-xl flex items-center justify-center text-white hover:bg-blue-500 transform group-hover:scale-110 transition-all duration-300 shadow-lg group-hover:shadow-2xl">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                  </svg>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Custom CSS */}
      {/* <style jsx>{`
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style> */}
    </div>
  );
};

export default Home;