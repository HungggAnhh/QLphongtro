// src/pages/public/Home.jsx
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { fetchAllBaiDang } from "../../data/BaiDangService";
import ChatWidget from "../../components/ChatWidget";
import AllProduct from "../../data/Allproduct";
import {
  FaMapMarkerAlt,
  FaTag,
  FaStar,
  FaRulerCombined,
  FaHome,
  FaSearch,
  FaHeart,
  FaArrowRight,
} from "react-icons/fa";

// ===== Utils =====
const toVND = (n) =>
  `${Number(n || 0).toLocaleString("vi-VN")}đ/tháng`;

// Lấy danh sách ảnh fallback từ AllProduct (thumbnail hoặc ảnh đầu tiên)
const FALLBACK_IMAGES = AllProduct
  .map((p) => p.thumbnail || (Array.isArray(p.images) ? p.images[0] : null))
  .filter(Boolean);

// Chuẩn hoá 1 item từ BE thành cấu trúc giống item bên AllProduct
// function normalizeBackendItem(item, idx = 0) {
//   const id = String(item.id ?? item.maPt ?? `be-${idx}`);
//   const title = item.title || item.tenPhong || "Phòng trọ";
//   const location = item.location || item.diaChi || "";
//   const area =
//     item.area ||
//     (item.kichThuoc ? `${item.kichThuoc}` : ""); // bạn đã render m² trong UI
//   const price =
//     item.price || (item.giaTien != null ? toVND(item.giaTien) : "");
//   const description = item.description || item.moTa || "";
//   const rating = item.rating ?? 4.5;

//   // Ảnh
//   let images = Array.isArray(item.images) ? item.images.filter(Boolean) : [];
//   let thumbnail = item.thumbnail || images[0];

//   // Fallback ảnh cố định nếu thiếu
//   if (!thumbnail) {
//     const fb = FALLBACK_IMAGES.length
//       ? FALLBACK_IMAGES[idx % FALLBACK_IMAGES.length]
//       : null;
//     if (fb) {
//       thumbnail = fb;
//     }
//   }
//   if (!images.length && thumbnail) images = [thumbnail];

//   return {
//     id,
//     title,
//     location,
//     area,
//     price,
//     description,
//     rating,
//     thumbnail,
//     images,
//     // giữ lại raw cho trang detail nếu cần
//     _raw: item,
//     amenities: Array.isArray(item.amenities) ? item.amenities : [],
//     contact: item.contact || {},
//   };
// }
const normalizeBackendItem = (it) => {
  // Ảnh: ưu tiên it.hinhAnhs -> /uploads/tenFileAnh
  const imgsFromRel = Array.isArray(it.hinhAnhs)
    ? it.hinhAnhs
      .map(x => x?.url || (x?.tenFileAnh ? `/uploads/${x.tenFileAnh}` : null))
      .filter(Boolean)
    : [];

  const imgs = Array.isArray(it.images) && it.images.length ? it.images : imgsFromRel;
  const thumb = it.thumbnail || imgs[0] || "";

  // Giá: ưu tiên field BE giaTien (number) -> format VND
  const priceStr = it.price ?? (it.giaTien != null ? toVND(it.giaTien) : "");

  return {
    id: String(it.id ?? it.maPt ?? ""),     // luôn là string
    title: it.title ?? it.tenPhong ?? "Phòng trọ",
    price: priceStr,
    area: it.area ?? it.kichThuoc ?? "",
    location: it.location ?? it.diaChi ?? "",
    rating: Number(it.rating ?? 4.5),
    thumbnail: thumb,
    images: imgs.length ? imgs : (thumb ? [thumb] : []),
    description: it.description ?? it.moTa ?? "",
    contact: it.contact ?? {
      owner: it.tenNguoiDang ?? it.tenNguoiLienHe ?? "Chủ trọ",
      phone: it.soDienThoai ?? "",
      email: it.email ?? "",
      createdAt: it.ngayDang ?? "",
    },
    amenities: Array.isArray(it.amenities) ? it.amenities : [],
  };
};

// Chuẩn hoá 1 item cứng trong AllProduct (đảm bảo có string id)
const normalizeStaticItem = (it) => ({
  id: String(it.id),                // ví dụ: "room-1"
  title: it.title ?? "",
  price: it.price ?? "",
  area: it.area ?? "",
  location: it.location ?? "",
  rating: Number(it.rating ?? 4.5),
  thumbnail: it.thumbnail ?? "",
  images: Array.isArray(it.images) ? it.images : (it.thumbnail ? [it.thumbnail] : []),
  description: it.description ?? "",
  contact: it.contact ?? { owner: "Chủ trọ", phone: "", email: "", createdAt: "" },
  amenities: Array.isArray(it.amenities) ? it.amenities : [],
});
const mergeUniqueById = (staticList, backendList) => {
  const map = new Map();
  [...staticList, ...backendList].forEach((item) => {
    map.set(String(item.id), item); // phần sau (BE) sẽ ghi đè nếu trùng id
  });
  return [...map.values()];
};
// Chuẩn hoá text để so khớp "lỏng"
const normText = (s) =>
  (s || "")
    .toString()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "") // bỏ dấu
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();

// Lấy số từ price ( "2.500.000đ/tháng" -> 2500000 )
const priceToNumber = (p) => {
  if (p == null) return 0;
  if (typeof p === "number") return p;
  const m = String(p).match(/\d+/g);
  return m ? Number(m.join("")) : 0;
};

// Khử trùng theo "nội dung": title+location+area+price (đã chuẩn hoá)
const uniqueByLooseSignature = (arr) => {
  const m = new Map();
  for (const it of arr || []) {
    const sig = [
      normText(it.title || "phong tro"),
      normText(it.location || ""),
      normText(it.area || ""),
      priceToNumber(it.price),
    ].join("|");

    const old = m.get(sig);
    if (!old) m.set(sig, it);
    else {
      // Ưu tiên bản "đẹp" hơn: id số (BE) + có nhiều ảnh + có thumbnail
      const score = (o) =>
        (/\d+$/.test(String(o.id)) ? 10 : 0) +
        (Array.isArray(o.images) ? o.images.length : 0) +
        (o.thumbnail ? 1 : 0);
      if (score(it) > score(old)) m.set(sig, it);
    }
  }
  return [...m.values()];
};

const uniqueBySignature = (arr) => {
  const sigOf = (x) =>
    `${(x.title || "").trim().toLowerCase()}|` +
    `${(x.location || "").trim().toLowerCase()}|` +
    `${(x.price || "").trim().toLowerCase()}`;
  const m = new Map();
  for (const it of arr || []) {
    const k = sigOf(it);
    if (!m.has(k)) m.set(k, it);
    else {
      // ưu tiên bản có ảnh/đủ thông tin hơn
      const old = m.get(k);
      const score = (o) => (o?.images?.length ? 1 : 0) + (o?.thumbnail ? 1 : 0) + (o?.price ? 1 : 0);
      if (score(it) > score(old)) m.set(k, it);
    }
  }
  return [...m.values()];
};
const Home = () => {
  const [showAll, setShowAll] = useState(false);
  const [searchKeyword, setSearchKeyword] = useState("");
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errMsg, setErrMsg] = useState("");
  const dedupPreferBackendById = (items) => {
    const m = new Map();
    for (const x of items || []) {
      const key = String(x?.id ?? "");
      if (!key) continue;          // bỏ phần tử không có id
      m.set(key, x);               // set lại -> ghi đè sample bằng bản từ API
    }
    return Array.from(m.values());
  };
  // Tải dữ liệu: merge AllProduct (chuẩn hoá) + BE (chuẩn hoá + fallback ảnh)
  // --- trong component Home (giữ nguyên state rooms/loading/errMsg bạn đang dùng) ---
  useEffect(() => {
    let mounted = true;

    async function load() {
      setLoading(true);
      setErrMsg("");

      try {
        // 1) Dữ liệu cứng
        const staticList = AllProduct.map(normalizeStaticItem);

        // 2) Gọi BE
        const data = await fetchAllBaiDang().catch((e) => {
          console.error("Lỗi fetchAllBaiDang:", e);
          return null;
        });

        let backendRaw = [];
        if (Array.isArray(data)) backendRaw = data;
        else if (data?.content && Array.isArray(data.content)) backendRaw = data.content;

        const backendList = backendRaw.map(normalizeBackendItem);

        // 3) Merge & khử trùng theo id (BE override nếu trùng)
        const merged = mergeUniqueById(staticList, backendList);
        const finalList = uniqueByLooseSignature(merged).filter(
          (x) => normText(x.title) || normText(x.location) || priceToNumber(x.price) > 0
        );
        if (mounted) setRooms(merged);
      } catch (e) {
        console.error(e);
        if (mounted) {
          setRooms(AllProduct.map(normalizeStaticItem)); // fallback chỉ dữ liệu cứng
          setErrMsg("Không tải được danh sách mới, đang hiển thị dữ liệu mẫu.");
        }
      } finally {
        if (mounted) setLoading(false);
      }
    }

    load();
    return () => { mounted = false; };
  }, []);


  // Filter theo từ khoá
  const filteredRooms = useMemo(() => {
    const keyword = (searchKeyword || "").toLowerCase();
    return rooms.filter((room) => {
      return (
        (room.title || "").toLowerCase().includes(keyword) ||
        (room.location || "").toLowerCase().includes(keyword) ||
        (room.description || "").toLowerCase().includes(keyword) ||
        (room.area || "").toLowerCase().includes(keyword)
      );
    });
  }, [rooms, searchKeyword]);

  const roomsToDisplay = showAll ? filteredRooms : filteredRooms.slice(0, 3);

  return (
    <div className="bg-gradient-to-br from-slate-50 to-blue-50 min-h-screen">
      {/* Hero */}
      <section className="relative bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 text-white py-24 overflow-hidden">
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

          {/* Search */}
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
                <button
                  className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-8 py-4 hover:from-yellow-600 hover:to-orange-600 transition-all duration-300 font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105"
                  onClick={() => setShowAll(true)}
                >
                  <FaSearch className="inline mr-2" />
                  Tìm kiếm
                </button>
              </div>
            </div>
          </div>

          {/* Thông báo lỗi nho nhỏ nếu có */}
          {errMsg && (
            <p className="mt-4 text-yellow-200 text-sm opacity-90">{errMsg}</p>
          )}
        </div>
      </section>

      {/* Stats */}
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

      {/* Room list */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-black text-gray-800 mb-6">
            Phòng trọ <span className="text-blue-600">nổi bật</span>
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-lg leading-relaxed">
            Những phòng trọ được đánh giá cao nhất, với đầy đủ tiện nghi và vị trí thuận lợi
          </p>
        </div>

        {loading ? (
          <div className="py-12 text-center text-gray-500">Đang tải…</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {roomsToDisplay.map((room) => (
              <Link
                to={`/product/${room.id}`}
                key={`home-${room._raw ? 'be' : 'st'}-${room.id}`}
                className="group block transform transition-all duration-300 hover:-translate-y-2"
              >
                <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300">
                  <div className="relative overflow-hidden">
                    <img
                      src={room.thumbnail || (room.images && room.images[0]) || FALLBACK_IMAGES[0] || ""}
                      alt={room.title}
                      className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                    <div className="absolute bottom-4 left-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                      <FaTag className="inline mr-1" /> {room.price}
                    </div>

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
        )}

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

      {/* Why choose + Contact giữ nguyên */}
      {/* ... (phần dưới của bạn giữ nguyên như cũ) */}
    </div>
  );
};

export default Home;
