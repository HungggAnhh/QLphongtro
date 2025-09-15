// src/pages/public/Favorites.jsx
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useFavorites } from '../../context/FavoritesContext';
import {
  FaHeart,
  FaArrowLeft,
  FaMapMarkerAlt,
  FaTag,
  FaStar,
  FaRulerCombined,
  FaBed,
  FaBath,
  FaPhone,
  FaEnvelope,
  FaTrash,
  FaEye,
  FaShare,
  FaHome,
  FaHeartBroken,
  FaSearch,
  FaFilter,
  FaSortAmountDown,
  FaList,
  FaCheckCircle
  
} from 'react-icons/fa';
import { HiViewGrid } from "react-icons/hi";

const Favorites = () => {
  const navigate = useNavigate();
  const { favorites, removeFromFavorites, clearFavorites } = useFavorites();
  const [viewMode, setViewMode] = useState('grid'); // 'grid' hoặc 'list'
  const [sortBy, setSortBy] = useState('newest'); // 'newest', 'price-low', 'price-high', 'rating'
  const [searchTerm, setSearchTerm] = useState('');
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  // Filter và sort favorites
  const filteredAndSortedFavorites = favorites
    .filter(item => 
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.location.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return parseFloat(a.price.replace(/[^\d]/g, '')) - parseFloat(b.price.replace(/[^\d]/g, ''));
        case 'price-high':
          return parseFloat(b.price.replace(/[^\d]/g, '')) - parseFloat(a.price.replace(/[^\d]/g, ''));
        case 'rating':
          return (b.rating || 0) - (a.rating || 0);
        default: // newest
          return 0;
      }
    });

  const handleRemoveFavorite = (product, event) => {
    event.preventDefault();
    removeFromFavorites(product.id);
  };

  const handleClearAll = () => {
    clearFavorites();
    setShowClearConfirm(false);
  };

  const handleShare = (product, event) => {
    event.preventDefault();
    if (navigator.share) {
      navigator.share({
        title: product.title,
        text: `Xem phòng trọ: ${product.title}`,
        url: `${window.location.origin}/product/${product.id}`
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(`${window.location.origin}/product/${product.id}`);
      alert('Đã copy link vào clipboard!');
    }
  };

  if (favorites.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        {/* Header */}
        <div className="bg-white/80 backdrop-blur-sm shadow-lg sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <button
                onClick={() => navigate(-1)}
                className="flex items-center bg-blue-50 text-blue-600 px-4 py-2 rounded-xl hover:bg-blue-100 transition-all duration-300 font-medium group"
              >
                <FaArrowLeft className="mr-2 group-hover:-translate-x-1 transition-transform duration-300" />
                Quay lại
              </button>
              
              <h1 className="text-2xl font-black text-gray-800 flex items-center">
                <FaHeart className="text-red-500 mr-3" />
                Yêu thích
              </h1>
              
              <div className="w-20"></div> {/* Spacer for center alignment */}
            </div>
          </div>
        </div>

        {/* Empty state */}
        <div className="container mx-auto px-4 py-16">
          <div className="text-center bg-white rounded-3xl shadow-xl p-16 max-w-2xl mx-auto">
            <div className="w-32 h-32 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-8">
              <FaHeartBroken className="text-red-500 text-5xl" />
            </div>
            <h2 className="text-4xl font-black text-gray-800 mb-6">Chưa có phòng yêu thích</h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Hãy khám phá và lưu những phòng trọ bạn thích để xem lại sau nhé!
            </p>
            <Link 
              to="/" 
              className="inline-flex items-center bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl font-bold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              <FaHome className="mr-3" />
              Khám phá phòng trọ
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Enhanced Header */}
      <div className="bg-white/80 backdrop-blur-sm shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center bg-blue-50 text-blue-600 px-4 py-2 rounded-xl hover:bg-blue-100 transition-all duration-300 font-medium group"
            >
              <FaArrowLeft className="mr-2 group-hover:-translate-x-1 transition-transform duration-300" />
              Quay lại
            </button>
            
            <h1 className="text-2xl font-black text-gray-800 flex items-center">
              <FaHeart className="text-red-500 mr-3" />
              Yêu thích ({favorites.length})
            </h1>
            
            <button
              onClick={() => setShowClearConfirm(true)}
              className="flex items-center bg-red-50 text-red-600 px-4 py-2 rounded-xl hover:bg-red-100 transition-all duration-300 font-medium"
            >
              <FaTrash className="mr-2" />
              Xóa tất cả
            </button>
          </div>

          {/* Search and Filter Bar */}
          <div className="flex flex-col md:flex-row gap-4 items-center">
            {/* Search */}

            {/* Sort */}
            <div className="flex items-center space-x-3">

              {/* View Mode Toggle */}
              <div className="flex bg-gray-100 rounded-xl p-1">
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        {filteredAndSortedFavorites.length === 0 ? (
          <div className="text-center bg-white rounded-2xl shadow-xl p-12">
            <FaSearch className="text-gray-400 text-6xl mx-auto mb-6" />
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Không tìm thấy kết quả</h3>
            <p className="text-gray-600">Thử thay đổi từ khóa tìm kiếm hoặc bộ lọc</p>
          </div>
        ) : (
          <>
            {viewMode === 'grid' ? (
              // Grid View
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredAndSortedFavorites.map((product) => (
                  <div key={product.id} className="group relative">
                    <Link
                      to={`/product/${product.id}`}
                      className="block transform transition-all duration-300 hover:-translate-y-2"
                    >
                      <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300">
                        <div className="relative overflow-hidden">
                          <img
                            src={product.thumbnail || product.images?.[0]}
                            alt={product.title}
                            className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                          
                          {/* Rating badge */}
                          <div className="absolute top-4 right-4 bg-yellow-400 text-white px-3 py-2 rounded-full font-bold shadow-lg">
                            <FaStar className="inline mr-1" /> {product.rating || '4.5'}
                          </div>
                          
                          {/* Price badge */}
                          <div className="absolute bottom-4 left-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-full font-bold shadow-lg">
                            <FaTag className="inline mr-1" /> {product.price}
                          </div>

                          {/* Action buttons */}
                          <div className="absolute top-4 left-4 space-y-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                            <button
                              onClick={(e) => handleShare(product, e)}
                              className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-700 hover:bg-white hover:text-blue-600 transition-all duration-300 shadow-lg hover:shadow-xl"
                            >
                              <FaShare size={14} />
                            </button>
                          </div>
                        </div>
                        
                        <div className="p-6">
                          <h3 className="font-black text-xl mb-3 text-gray-800 group-hover:text-blue-600 transition-colors line-clamp-2">{product.title}</h3>
                          <p className="text-gray-600 mb-4 flex items-center">
                            <FaMapMarkerAlt className="text-red-500 mr-2 flex-shrink-0" /> 
                            <span className="line-clamp-1">{product.location}</span>
                          </p>
                          <div className="flex flex-wrap gap-2 mb-4">
                            {product.area && (
                              <span className="bg-blue-50 text-blue-700 px-3 py-2 rounded-lg text-sm font-medium flex items-center">
                                <FaRulerCombined className="mr-1" /> {product.area}
                              </span>
                            )}
                            <span className="bg-green-50 text-green-700 px-3 py-2 rounded-lg text-sm font-medium flex items-center">
                              <FaBed className="mr-1" /> Khép kín
                            </span>
                          </div>
                        </div>
                      </div>
                    </Link>
                    
                    {/* Remove button */}
                    <button
                      onClick={(e) => handleRemoveFavorite(product, e)}
                      className="absolute top-2 right-2 w-10 h-10 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-red-600 shadow-lg hover:shadow-xl transform scale-90 hover:scale-100"
                    >
                      <FaTrash size={14} />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              // List View
              <div className="space-y-6">
                {filteredAndSortedFavorites.map((product) => (
                  <div key={product.id} className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden">
                    <Link to={`/product/${product.id}`} className="block">
                      <div className="flex flex-col md:flex-row">
                        <div className="relative md:w-80 h-64 md:h-auto overflow-hidden">
                          <img
                            src={product.thumbnail || product.images?.[0]}
                            alt={product.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <div className="absolute top-4 right-4 bg-yellow-400 text-white px-3 py-2 rounded-full font-bold shadow-lg">
                            <FaStar className="inline mr-1" /> {product.rating || '4.5'}
                          </div>
                          <div className="absolute bottom-4 left-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-full font-bold shadow-lg">
                            <FaTag className="inline mr-1" /> {product.price}
                          </div>
                        </div>
                        
                        <div className="flex-1 p-6">
                          <div className="flex justify-between items-start mb-4">
                            <div className="flex-1">
                              <h3 className="font-black text-2xl mb-3 text-gray-800 group-hover:text-blue-600 transition-colors">{product.title}</h3>
                              <p className="text-gray-600 mb-4 flex items-center text-lg">
                                <FaMapMarkerAlt className="text-red-500 mr-2 flex-shrink-0" /> {product.location}
                              </p>
                            </div>
                            
                            <div className="flex items-center space-x-2 ml-4">
                              <button
                                onClick={(e) => handleShare(product, e)}
                                className="w-12 h-12 bg-gray-100 text-gray-600 rounded-xl hover:bg-blue-50 hover:text-blue-600 transition-all duration-300 flex items-center justify-center"
                              >
                                <FaShare />
                              </button>
                              <button
                                onClick={(e) => handleRemoveFavorite(product, e)}
                                className="w-12 h-12 bg-red-100 text-red-600 rounded-xl hover:bg-red-500 hover:text-white transition-all duration-300 flex items-center justify-center"
                              >
                                <FaTrash />
                              </button>
                            </div>
                          </div>
                          
                          <div className="flex flex-wrap gap-3 mb-6">
                            {product.area && (
                              <span className="bg-blue-50 text-blue-700 px-4 py-2 rounded-xl text-sm font-medium flex items-center">
                                <FaRulerCombined className="mr-2" /> {product.area}
                              </span>
                            )}
                            <span className="bg-green-50 text-green-700 px-4 py-2 rounded-xl text-sm font-medium flex items-center">
                              <FaBed className="mr-2" /> Khép kín
                            </span>
                            <span className="bg-purple-50 text-purple-700 px-4 py-2 rounded-xl text-sm font-medium flex items-center">
                              <FaBath className="mr-2" /> WC riêng
                            </span>
                          </div>
                          
                          {product.description && (
                            <p className="text-gray-600 line-clamp-2 mb-4">{product.description}</p>
                          )}
                          
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4 text-sm text-gray-500">
                              <span className="flex items-center">
                                <FaEye className="mr-1" /> Xem chi tiết
                              </span>
                            </div>
                            <div className="text-3xl font-black text-blue-600">
                              {product.price}
                            </div>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {/* Clear Confirmation Modal */}
      {showClearConfirm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
          <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full">
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <FaTrash className="text-red-500 text-2xl" />
              </div>
              <h3 className="text-2xl font-black text-gray-800 mb-4">Xóa tất cả yêu thích?</h3>
              <p className="text-gray-600 mb-8">Bạn có chắc chắn muốn xóa tất cả {favorites.length} phòng khỏi danh sách yêu thích? Hành động này không thể hoàn tác.</p>
              
              <div className="flex space-x-4">
                <button
                  onClick={() => setShowClearConfirm(false)}
                  className="flex-1 bg-gray-100 text-gray-700 py-3 px-6 rounded-xl font-bold hover:bg-gray-200 transition-all duration-300"
                >
                  Hủy
                </button>
                <button
                  onClick={handleClearAll}
                  className="flex-1 bg-red-500 text-white py-3 px-6 rounded-xl font-bold hover:bg-red-600 transition-all duration-300"
                >
                  Xóa tất cả
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Custom CSS */}
      {/* <style jsx>{`
        .line-clamp-1 {
          display: -webkit-box;
          -webkit-line-clamp: 1;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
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

export default Favorites;