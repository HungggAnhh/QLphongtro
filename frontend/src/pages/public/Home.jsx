// src/pages/public/Home.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
//import AllProduct from "../../data/Allproduct";
import { fetchAllBaiDang } from "../../data/BaiDangService";
//import { fetchAllBaiDang } from "../../services/BaiDangService";
import ChatWidget from "../../components/ChatWidget";
import { useEffect } from "react";
import {
  FaMapMarkerAlt,
  FaTag,
  FaStar,
  FaRulerCombined,
  FaHome,
} from "react-icons/fa";

const Home = () => {
  const [showAll, setShowAll] = useState(false);
  const [searchKeyword, setSearchKeyword] = useState("");
  const [baiDangList, setBaiDangList] = useState([])
  const [allProduc  , setAllProduct] = useState([]);

  /**
   * 
   * const filteredRooms = AllProduct.filter((room) => {
    const keyword = searchKeyword.toLowerCase();
    return (
      room.title.toLowerCase().includes(keyword) ||
      room.location.toLowerCase().includes(keyword) ||
      room.description.toLowerCase().includes(keyword) ||
      room.area.toLowerCase().includes(keyword)
    );
  });
   */
  

  /**
   * useEffect(() => {
    if (!document.getElementById("tawk-script")) {
      const s1 = document.createElement("script");
      s1.async = true;
      s1.src = "https://embed.tawk.to/688b9d227e917b19269bf4f8/1j1glrk4l";
      s1.charset = "UTF-8";
      s1.setAttribute("crossorigin", "*");
      s1.setAttribute("id", "tawk-script");

      document.body.appendChild(s1);
    }
  }, []);

   * 
   */
//   useEffect(() => {
//   fetchAllBaiDang()
//     .then((data) => setAllProduct(data))
//     .catch((error) => console.error("Lỗi tải bài đăng:", error));
// }, []);

//   useEffect(() => {
//     fetchAllBaiDang().then(setBaiDangList).catch(console.error);
//   }, []);
  /**

  
 */
useEffect(() => {
  fetchAllBaiDang()
    .then((data) => {
      console.log("API /all-product trả về:", data);

      // Ép kiểu array
      if (Array.isArray(data)) {
        setBaiDangList(data);
      } else if (data?.content && Array.isArray(data.content)) {
        setBaiDangList(data.content);
      } else {
        setBaiDangList([]); // fallback
      }
    })
    .catch((error) => {
      console.error("Lỗi tải bài đăng:", error);
      setBaiDangList([]); // fallback khi lỗi
    });
}, []);

// const filteredRooms = baiDangList.filter((room) => {
//   const keyword = searchKeyword.toLowerCase();
//   return (
//     (room.tenPhong || "").toLowerCase().includes(keyword) ||
//     (room.diaChi || "").toLowerCase().includes(keyword) ||
//     (room.moTa || "").toLowerCase().includes(keyword) ||
//     (room.kichThuoc || "").toLowerCase().includes(keyword)
//   );
// });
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

  /** 
   * const filteredRooms = baiDangList.filter((room) => {
  const keyword = searchKeyword.toLowerCase();
  return (
    room.tenPhong?.toLowerCase().includes(keyword) ||
    room.diaChi?.toLowerCase().includes(keyword) ||
    room.moTa?.toLowerCase().includes(keyword) ||
    room.kichThuoc?.toLowerCase().includes(keyword)
  );
});
   * 
  */
  
  
  
  const roomsToDisplay = showAll ? filteredRooms : filteredRooms.slice(0, 3);

  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-700 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Tìm Phòng Trọ Hoàn Hảo
          </h1>
          <p className="text-xl mb-8 opacity-90">
            Khám phá những phòng trọ chất lượng, giá tốt tại TP.HCM
          </p>
          <div className="max-w-md mx-auto">
            <div className="flex bg-white rounded-lg overflow-hidden shadow-lg">
              <input
                type="text"
                placeholder="Tìm kiếm theo khu vực..."
                className="flex-1 px-4 py-3 text-gray-700 focus:outline-none"
                value={searchKeyword}
                onChange={(e) => setSearchKeyword(e.target.value)}
              />
              <button className="bg-yellow-500 text-white px-6 py-3 hover:bg-yellow-600 transition-colors">
                Tìm kiếm
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">500+</div>
              <div className="text-gray-600">Phòng trọ</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-600 mb-2">
                1000+
              </div>
              <div className="text-gray-600">Khách hàng hài lòng</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-600 mb-2">
                24/7
              </div>
              <div className="text-gray-600">Hỗ trợ khách hàng</div>
            </div>
          </div>
        </div>
      </section>

      {/* Danh sách phòng */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Phòng trọ nổi bật
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Những phòng trọ được đánh giá cao nhất, với đầy đủ tiện nghi và vị
            trí thuận lợi
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {roomsToDisplay.map((room) => (
            <Link
              to={`/product/${room.id}`}
              key={room.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:-translate-y-2 hover:shadow-xl transition-all duration-300 group"
            >
              <div className="relative overflow-hidden">
                <img
                  src={room.thumbnail} // ✅ đúng (dữ liệu từ backend)
                  alt={room.title}
                  //src={`http://localhost:8080/uploads/${room.tenFileAnh}`}
                  //alt={room.tenPhong}
                  className="w-full h-52 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-3 right-3 bg-yellow-400 text-white px-3 py-1 rounded-full text-sm font-medium shadow-lg">
                  <FaStar className="inline mr-1" /> {room.rating}
                </div>
                <div className="absolute bottom-3 left-3 bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-medium shadow-lg">
                  <FaTag className="inline mr-1" /> {room.price}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              <div className="p-6">
                <h3 className="font-bold text-lg mb-3 text-gray-800 group-hover:text-blue-600 transition-colors line-clamp-2">
                  {room.title}
                </h3>
                <div className="flex items-start text-gray-600 mb-4">
                  <FaMapMarkerAlt className="text-red-500 mr-2 mt-1 flex-shrink-0" />
                  <span className="text-sm leading-relaxed">
                    {room.location}
                  </span>
                </div>
                <div className="flex flex-wrap gap-3 mb-4">
                  <div className="flex items-center bg-gray-50 px-3 py-1 rounded-lg text-sm text-gray-700">
                    <FaRulerCombined className="mr-2 text-blue-500" />
                    <span>{room.area}</span>
                  </div>
                  <div className="flex items-center bg-gray-50 px-3 py-1 rounded-lg text-sm text-gray-700">
                    <FaHome className="mr-2 text-green-500" />
                    <span>Phòng khép kín</span>
                  </div>
                </div>
                <p className="text-gray-600 text-sm line-clamp-2 mb-4">
                  {room.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-blue-600 font-medium text-sm group-hover:text-blue-700">
                    Xem chi tiết →
                  </span>
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                    <FaHome className="text-blue-600 text-sm" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Toggle Button */}
        <div className="text-center mt-12">
          <button
            onClick={() => setShowAll(!showAll)}
            className="inline-flex items-center bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl"
          >
            <FaHome className="mr-2" />
            {showAll ? "Thu gọn" : "Xem tất cả phòng trọ"}
          </button>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="bg-gray-100 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Tại sao chọn chúng tôi?
            </h2>
            <p className="text-gray-600">
              Những lý do khiến bạn nên tin tưởng dịch vụ của chúng tôi
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-white rounded-lg shadow-md">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaHome className="text-blue-600 text-2xl" />
              </div>
              <h3 className="font-bold text-lg mb-2">Phòng trọ chất lượng</h3>
              <p className="text-gray-600">
                Tất cả phòng trọ đều được kiểm tra và đảm bảo chất lượng
              </p>
            </div>

            <div className="text-center p-6 bg-white rounded-lg shadow-md">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaTag className="text-green-600 text-2xl" />
              </div>
              <h3 className="font-bold text-lg mb-2">Giá cả hợp lý</h3>
              <p className="text-gray-600">
                Cam kết giá tốt nhất thị trường, không phí ẩn
              </p>
            </div>

            <div className="text-center p-6 bg-white rounded-lg shadow-md">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaStar className="text-purple-600 text-2xl" />
              </div>
              <h3 className="font-bold text-lg mb-2">Hỗ trợ tận tình</h3>
              <p className="text-gray-600">
                Đội ngũ tư vấn chuyên nghiệp, hỗ trợ 24/7
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
