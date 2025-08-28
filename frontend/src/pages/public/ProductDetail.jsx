// src/pages/public/ProductDetail.jsx
import { useParams, Link, useNavigate } from "react-router-dom";
import { useState, useRef } from "react";
import AllProduct from "../../data/Allproduct";
import { fetchAllBaiDang } from "../../data/BaiDangService";
import { useEffect } from "react";
import { useFavorites } from "../../context/FavoritesContext";
import { useToast } from "../../context/ToastContext";
import HeartAnimation from "../../components/HeartAnimation";
import ActionButtons from "./ActionButtons";
import { useUser, useClerk } from "@clerk/clerk-react";


import {
  FaMapMarkerAlt,
  FaTag,
  FaStar,
  FaRulerCombined,
  FaBed,
  FaBath,
  FaArrowLeft,
  FaChevronLeft,
  FaChevronRight,
  FaPhone,
  FaEnvelope,
  FaUser,
  FaCalendarAlt,
  FaWifi,
  FaCar,
  FaSnowflake,
  FaTv,
  FaUtensils,
  FaCheckCircle,
  FaHome,
  FaHeart,
  FaShare
} from "react-icons/fa";

console.log("AllProduct data:", AllProduct);

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [allProduct, setAllProduct] = useState([]);
  const [triggerHeartAnimation, setTriggerHeartAnimation] = useState(false);
  const heartButtonRef = useRef(null);
  const { user } = useUser();
  const { openSignIn } = useClerk();

  
  // Context hooks
  const { isFavorite, toggleFavorite } = useFavorites();
  const { showFavorite, showSuccess } = useToast();

  console.log("Product ID from params:", id);

  // Tìm sản phẩm theo ID
  const product = allProduct.find(item => item.id === id);

  console.log("Found product:", product);

  useEffect(() => {
    fetchAllBaiDang()
      .then((data) => {
        let backendData = [];

        if (Array.isArray(data)) {
          backendData = data;
        } else if (data?.content && Array.isArray(data.content)) {
          backendData = data.content;
        }

        // Gộp phòng mặc định + backend
        setAllProduct([...AllProduct, ...backendData]);
      })
      .catch((error) => {
        console.error("Lỗi tải chi tiết sản phẩm:", error);
        setAllProduct(AllProduct); // fallback chỉ có dữ liệu cứng
      });
  }, []);

  // Nếu không tìm thấy sản phẩm
  if (!product) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Không tìm thấy phòng trọ</h2>
        <p className="text-gray-600 mb-4">ID: {id}</p>
        <p className="text-gray-600 mb-4">Available IDs: {AllProduct.map(p => p.id).join(', ')}</p>
        <Link 
          to="/" 
          className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors"
        >
          Quay về trang chủ
        </Link>
      </div>
    );
  }

  // Chuyển ảnh trước/sau
  const prevImage = () => {
    setCurrentImageIndex(prev => 
      prev === 0 ? product.images.length - 1 : prev - 1
    );
  };

  const nextImage = () => {
    setCurrentImageIndex(prev => 
      prev === product.images.length - 1 ? 0 : prev + 1
    );
  };

  // Enhanced favorite handling với animation và toast
  const handleFavorite = () => {
  if (!user) {
    openSignIn({
      redirectUrl: window.location.pathname, // Sau đăng nhập, quay lại trang hiện tại
    });
    return;
  }

  const wasAlreadyFavorite = isFavorite(product.id);

  if (!wasAlreadyFavorite) {
    // Thêm vào yêu thích
    setTriggerHeartAnimation(true);
    toggleFavorite(product);
    showFavorite(
      "Đã thêm vào yêu thích!",
      `${product.title} đã được lưu vào danh sách yêu thích của bạn.`,
      3000
    );
  } else {
    // Bỏ yêu thích
    toggleFavorite(product);
    showFavorite(
      "Đã xóa khỏi yêu thích!",
      `${product.title} đã bị xóa khỏi danh sách yêu thích.`,
      3000
    );
  }
};


  // Handle save favorite button
  const handleSaveFavorite = () => {
  if (!user) {
    openSignIn({
      redirectUrl: window.location.pathname,
    });
    return;
  }

  if (!isFavorite(product.id)) {
    toggleFavorite(product);
    showSuccess(
      "Đã lưu tin!",
      "Phòng trọ đã được thêm vào danh sách yêu thích.",
      2500
    );
  } else {
    toggleFavorite(product);
    showSuccess(
      "Đã bỏ lưu tin!",
      "Phòng trọ đã bị xóa khỏi danh sách yêu thích.",
      2500
    );
  }
};


  // Get heart button position for animation
  const getHeartButtonPosition = () => {
    if (heartButtonRef.current) {
      const rect = heartButtonRef.current.getBoundingClientRect();
      return {
        x: (rect.left / window.innerWidth) * 100,
        y: (rect.top / window.innerHeight) * 100
      };
    }
    return { x: 50, y: 20 };
  };

  // Default amenities nếu không có trong data
  const defaultAmenities = [
    { name: "Wifi miễn phí", icon: "wifi" },
    { name: "Chỗ đậu xe", icon: "car" },
    { name: "Điều hòa", icon: "snowflake" },
    { name: "TV", icon: "tv" },
    { name: "Bếp chung", icon: "utensils" }
  ];

  // Default contact nếu không có trong data
  const defaultContact = {
    owner: "Chủ trọ",
    phone: "0123 456 789",
    email: "contact@example.com",
    createdAt: "15/12/2024"
  };

  const amenities = product.amenities || defaultAmenities;
  const contact = product.contact || defaultContact;

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Heart Animation Component */}
      <HeartAnimation
        triggerAnimation={triggerHeartAnimation}
        targetPosition={getHeartButtonPosition()}
        onAnimationComplete={() => setTriggerHeartAnimation(false)}
      />

      {/* Header với nút quay lại và favorite */}
      <div className="bg-white shadow-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center text-blue-500 hover:text-blue-600 transition-colors"
            >
              <FaArrowLeft className="mr-2" />
              Quay lại
            </button>

            <div className="flex items-center space-x-3">
              <button
                ref={heartButtonRef}
                onClick={handleFavorite}
                className={`p-2 rounded-full transition-all duration-300 ${
                  isFavorite(product.id)
                    ? 'bg-red-500 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-red-50 hover:text-red-500'
                }`}
                title={isFavorite(product.id) ? 'Xem danh sách yêu thích' : 'Thêm vào yêu thích'}
              >
                <FaHeart />
              </button>

              <button className="p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-blue-50 hover:text-blue-600 transition-colors">
                <FaShare />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cột trái - Hình ảnh và thông tin chính */}
          <div className="lg:col-span-2">
            {/* Gallery ảnh */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden mb-6">
              <div className="relative">
                <img
                  src={product.images[currentImageIndex]}
                  alt={product.title}
                  className="w-full h-96 object-contain bg-gray-100"
                  style={{
                    maxHeight: '500px',
                    objectFit: 'contain',
                    objectPosition: 'center'
                  }}
                />
                
                {/* Navigation buttons */}
                {product.images.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-60 text-white p-3 rounded-full hover:bg-opacity-80 transition-all shadow-lg"
                    >
                      <FaChevronLeft size={18} />
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-60 text-white p-3 rounded-full hover:bg-opacity-80 transition-all shadow-lg"
                    >
                      <FaChevronRight size={18} />
                    </button>
                  </>
                )}

                {/* Rating badge */}
                <div className="absolute top-4 right-4 bg-yellow-400 text-white px-3 py-1 rounded-full text-sm font-medium shadow-lg">
                  <FaStar className="inline mr-1" /> {product.rating}
                </div>

                {/* Image counter */}
                <div className="absolute bottom-4 left-4 bg-black bg-opacity-60 text-white px-3 py-1 rounded-full text-sm">
                  {currentImageIndex + 1} / {product.images.length}
                </div>

                {/* Fullscreen button */}
                <button
                  onClick={() => window.open(product.images[currentImageIndex], '_blank')}
                  className="absolute bottom-4 right-4 bg-black bg-opacity-60 text-white p-2 rounded-full hover:bg-opacity-80 transition-all"
                  title="Xem ảnh kích thước đầy đủ"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M3 4a1 1 0 011-1h4a1 1 0 010 2H6.414l2.293 2.293a1 1 0 11-1.414 1.414L5 6.414V8a1 1 0 01-2 0V4zm9 1a1 1 0 010-2h4a1 1 0 011 1v4a1 1 0 01-2 0V6.414l-2.293 2.293a1 1 0 11-1.414-1.414L13.586 5H12zm-9 7a1 1 0 012 0v1.586l2.293-2.293a1 1 0 111.414 1.414L6.414 15H8a1 1 0 010 2H4a1 1 0 01-1-1v-4zm13-1a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 010-2h1.586l-2.293-2.293a1 1 0 111.414-1.414L15 13.586V12a1 1 0 011-1z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>

              {/* Thumbnail images */}
              {product.images.length > 1 && (
                <div className="p-4">
                  <div className="flex space-x-3 overflow-x-auto pb-2">
                    {product.images.map((image, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`flex-shrink-0 w-24 h-24 rounded-lg overflow-hidden border-3 transition-all ${
                          index === currentImageIndex 
                            ? 'border-blue-500 shadow-lg transform scale-105' 
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <img
                          src={image}
                          alt={`${product.title} ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Thông tin chi tiết */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h1 className="text-3xl font-bold text-gray-800 mb-4">{product.title}</h1>
              
              <div className="flex items-center text-gray-600 mb-4">
                <FaMapMarkerAlt className="text-red-500 mr-2" />
                <span className="text-lg">{product.location}</span>
              </div>

              <div className="flex flex-wrap gap-4 mb-6">
                {product.area && (
                  <div className="flex items-center bg-gray-100 px-4 py-2 rounded-lg">
                    <FaRulerCombined className="text-blue-500 mr-2" />
                    <span className="font-medium">{product.area}</span>
                  </div>
                )}
                <div className="flex items-center bg-gray-100 px-4 py-2 rounded-lg">
                  <FaBed className="text-blue-500 mr-2" />
                  <span className="font-medium">Phòng khép kín</span>
                </div>
                <div className="flex items-center bg-gray-100 px-4 py-2 rounded-lg">
                  <FaBath className="text-blue-500 mr-2" />
                  <span className="font-medium">WC riêng</span>
                </div>
              </div>

              {/* Mô tả */}
              <div className="mb-6">
                <h3 className="text-xl font-semibold mb-3">Mô tả</h3>
                <p className="text-gray-700 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Tiện nghi */}
              <div className="mb-6">
                <h3 className="text-xl font-semibold mb-4">Tiện nghi</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {amenities.map((amenity, index) => (
                    <div key={index} className="flex items-center text-gray-700 bg-green-50 p-3 rounded-lg">
                      <FaCheckCircle className="text-green-500 mr-3" />
                      <span className="text-sm">{amenity.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Cột phải - Thông tin liên hệ và giá */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
              <div className="text-center mb-6">
                <div className="text-3xl font-bold text-blue-600 mb-2">
                  <FaTag className="inline mr-2" />
                  {product.price}
                </div>
              </div>

              {/* Thông tin chủ trọ */}
              <div className="border-t pt-6 mb-6">
                <h4 className="font-semibold mb-4 flex items-center">
                  <FaUser className="mr-2 text-gray-500" />
                  Thông tin liên hệ
                </h4>
                <div className="space-y-3 text-sm text-gray-600">
                  <div className="flex items-center p-2 bg-gray-50 rounded">
                    <FaUser className="mr-3 text-gray-400" />
                    <div>
                      <div className="font-medium text-gray-800">{contact.owner}</div>
                      <div className="text-xs text-gray-500">Chủ trọ</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center p-2 bg-gray-50 rounded">
                    <FaPhone className="mr-3 text-green-500" />
                    <div>
                      <div className="font-medium text-gray-800">{contact.phone}</div>
                      <div className="text-xs text-gray-500">Điện thoại</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center p-2 bg-gray-50 rounded">
                    <FaEnvelope className="mr-3 text-blue-500" />
                    <div>
                      <div className="font-medium text-gray-800">{contact.email}</div>
                      <div className="text-xs text-gray-500">Email</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center p-2 bg-gray-50 rounded">
                    <FaCalendarAlt className="mr-3 text-purple-500" />
                    <div>
                      <div className="font-medium text-gray-800">{contact.createdAt}</div>
                      <div className="text-xs text-gray-500">Ngày đăng</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Buttons */}
              <div className="space-y-3">
                <a
                  href={`tel:${contact.phone}`}
                  className="w-full bg-green-500 text-white py-3 px-4 rounded-lg font-medium hover:bg-green-600 transition-colors flex items-center justify-center"
                >
                  <FaPhone className="mr-2" />
                  Gọi điện thoại
                </a>
                
                <a
                  href={`mailto:${contact.email}`}
                  className="w-full bg-purple-500 text-white py-3 px-4 rounded-lg font-medium hover:bg-purple-600 transition-colors flex items-center justify-center"
                >
                  <FaEnvelope className="mr-2" />
                  Gửi email
                </a>
                
                <button 
                  onClick={handleSaveFavorite}
                  className={`w-full py-3 px-4 rounded-lg font-medium transition-colors border flex items-center justify-center ${
                    isFavorite(product.id)
                      ? 'bg-red-50 text-red-600 border-red-300 hover:bg-red-100'
                      : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {isFavorite(product.id) ? (
                    <>
                      <FaHeart className="mr-2 text-red-500" />
                      Đã Thêm Vào Yêu Thích
                    </>
                  ) : (
                    <>
                      <FaStar className="mr-2" />
                      Thêm Vào Yêu Thích
                    </>
                  )}
                </button>
              </div>

              {/* Cảnh báo */}
              <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <p className="text-sm text-yellow-800">
                  <strong>Lưu ý:</strong> Hãy kiểm tra kỹ thông tin và xem phòng trực tiếp trước khi đặt cọc.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Phòng liên quan */}
        <div className="mt-12">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">Phòng trọ tương tự</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {AllProduct
              .filter(room => room.id !== product.id)
              .slice(0, 3)
              .map((room) => (
                <Link
                  to={`/product/${room.id}`}
                  key={room.id}
                  className="bg-white rounded-lg shadow-md overflow-hidden hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="relative">
                    <img
                      src={room.thumbnail}
                      alt={room.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-2 right-2 bg-yellow-400 text-white px-2 py-1 rounded text-sm font-medium">
                      <FaStar className="inline mr-1" /> {room.rating}
                    </div>
                    <div className="absolute bottom-2 left-2 bg-blue-500 text-white px-2 py-1 rounded text-sm font-medium">
                      <FaTag className="inline mr-1" /> {room.price}
                    </div>
                  </div>
                  <div className="p-4">
                    <h4 className="font-bold text-lg mb-2">{room.title}</h4>
                    <p className="text-gray-600 mb-3 flex items-center">
                      <FaMapMarkerAlt className="text-red-500 mr-2" /> {room.location}
                    </p>
                    <div className="flex flex-wrap gap-2 text-sm text-gray-700">
                      {room.area && (
                        <span className="bg-gray-100 px-2 py-1 rounded flex items-center">
                          <FaRulerCombined className="mr-1 text-blue-500" /> {room.area}
                        </span>
                      )}
                      <span className="bg-gray-100 px-2 py-1 rounded flex items-center">
                        <FaBed className="mr-1 text-blue-500" /> Khép kín
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </div>

      <ActionButtons />
    </div>
  );
};

export default ProductDetail;