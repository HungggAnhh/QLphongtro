// src/pages/public/ProductDetail.jsx
import { useParams, Link, useNavigate } from "react-router-dom";
import { useEffect, useMemo, useRef, useState } from "react";
import AllProductStatic from "../../data/Allproduct";
import { fetchAllBaiDang, deleteBaiDang } from "../../data/BaiDangService";
import { useFavorites } from "../../context/FavoritesContext";
import { useToast } from "../../context/ToastContext";
import HeartAnimation from "../../components/HeartAnimation";
import ActionButtons from "./ActionButtons";
import { useUser, useClerk } from "@clerk/clerk-react";
import { FaTrash } from "react-icons/fa";
import {
  FaMapMarkerAlt, FaTag, FaStar, FaRulerCombined, FaBed, FaBath,
  FaArrowLeft, FaChevronLeft, FaChevronRight, FaPhone, FaEnvelope,
  FaUser, FaCalendarAlt, FaCheckCircle, FaHeart,
} from "react-icons/fa";
import { isAdminClientSide } from "../../utils/auth";
import { mergePreferBackend } from "../../utils/unique";

// ===== Helpers (function declaration để tránh TDZ) =====
function isNumericId(v) {
  return /^\d+$/.test(String(v));
}
function isAdminContext() {
  try {
    return (
      (typeof window !== "undefined" &&
        window.location &&
        window.location.pathname.startsWith("/admin")) ||
      localStorage.getItem("role") === "ADMIN"
    );
  } catch {
    return false;
  }
}

// Map ID -> tên tiện nghi (khớp ThemPhong.jsx)
const AMENITY_MAP = {
  "1": "Máy lạnh",
  "2": "Quạt",
  "3": "TV",
  "4": "Tủ lạnh",
  "6": "Giường",
  "7": "Tủ quần áo",
  "8": "Bàn học",
  "9": "Wifi miễn phí",
  "10": "Bãi đỗ xe",
  "12": "An ninh 24/7",
};
// Dedup theo id (giữ phần tử xuất hiện sau cùng)
function uniqueById(arr) {
  const m = new Map();
  arr.forEach((x) => m.set(String(x?.id), x));
  return Array.from(m.values());
}
const defaultAmenities = [
  { name: "Wifi miễn phí" },
  { name: "Chỗ đậu xe" },
  { name: "Điều hòa" },
  { name: "TV" },
  { name: "Bếp chung" },
];

const defaultContact = {
  owner: "Chủ trọ",
  phone: "0123 456 789",
  email: "contact@example.com",
  createdAt: "15/12/2024",
};

function parseAmenities(raw) {
  if (!raw && raw !== 0) return [];
  let tokens = [];
  if (Array.isArray(raw)) {
    raw.forEach((it) => String(it).split(",").forEach((t) => tokens.push(t.trim())));
  } else {
    String(raw).split(",").forEach((t) => tokens.push(t.trim()));
  }
  const names = tokens
    .filter(Boolean)
    .map((t) => AMENITY_MAP[t] || t)
    .filter(Boolean);
  return [...new Set(names)].map((n) => ({ name: n }));
}

function formatDate(s) {
  if (!s) return "";
  try {
    const d = new Date(s);
    if (isNaN(d.getTime())) return String(s);
    const dd = String(d.getDate()).padStart(2, "0");
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const yy = d.getFullYear();
    return `${dd}/${mm}/${yy}`;
  } catch {
    return String(s);
  }
}

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [list, setList] = useState([]); // merge data cứng + BE
  const [loading, setLoading] = useState(true);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [triggerHeartAnimation, setTriggerHeartAnimation] = useState(false);
  const heartButtonRef = useRef(null);

  const { user } = useUser();
  const { openSignIn } = useClerk();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { showFavorite, showSuccess } = useToast();

  // tải data
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const data = await fetchAllBaiDang().catch(() => null);
        const backend = Array.isArray(data) ? data : data?.content ?? [];
       // ✅ Ưu tiên API, loại bỏ bài trùng ID
       const merged = backend.length
         ? mergePreferBackend(AllProductStatic, backend)
      : AllProductStatic;
    if (!cancelled) setList(merged);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  // tìm bài đăng
  const product = useMemo(
    () => list.find((p) => String(p.id) === String(id)),
    [list, id]
  );
function uniqueImages(arr) {
  const seen = new Set();
  return (arr || [])
    .map((u) => String(u || "").trim())
    .filter(Boolean)
    .filter((u) => {
      let key = u.toLowerCase();
      try {
        const url = new URL(u, window.location.origin);
        key = url.pathname.toLowerCase();
      } catch {}
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
}
  // ảnh
const normImages = useMemo(() => {
  let arr = [];
  if (Array.isArray(product?.images) && product.images.length) {
    arr = product.images;
  } else if (product?.thumbnail) {
    arr = [product.thumbnail];
  } else if (Array.isArray(product?.hinhAnhs) && product.hinhAnhs.length) {
    arr = product.hinhAnhs.map((x) => x.url || `/uploads/${x.tenFileAnh}`);
  }
  return uniqueImages(arr);
}, [product]);


  // tiện nghi
  const normAmenities = useMemo(() => {
    const fromAmenities = Array.isArray(product?.amenities) ? product.amenities : null;
    const fromTienNghi = product?.tienNghi ?? null;
    if (fromAmenities && fromAmenities.length) {
      return fromAmenities
        .map((a) => (typeof a === "string" ? { name: a } : a))
        .filter((a) => a && a.name);
    }
    const parsed = parseAmenities(fromTienNghi);
    return parsed.length ? parsed : defaultAmenities;
  }, [product]);

  // liên hệ
  const normContact = useMemo(() => {
    const c = product?.contact || {};
    const owner = c.owner ?? product?.tenNguoiDang ?? product?.tenNguoiLienHe ?? defaultContact.owner;
    const phone = c.phone ?? product?.soDienThoai ?? defaultContact.phone;
    const email = c.email ?? product?.email ?? defaultContact.email;
    const createdAtRaw = c.createdAt ?? product?.ngayDang ?? defaultContact.createdAt;
    return { owner, phone, email, createdAt: formatDate(createdAtRaw) };
  }, [product]);

  // ✅ chỉ cho xoá khi đang ở /admin hoặc có role admin từ Clerk/localStorage, và id là số
  const canDelete = useMemo(() => {
    const adminNow = isAdminClientSide() || isAdminContext();
    return adminNow && isNumericId(id);
  }, [id]);

const handleDelete = async () => {
  if (!canDelete) return;
  const ok = window.confirm("Bạn có chắc muốn xoá bài đăng này?");
  if (!ok) return;

  try {
    await deleteBaiDang(Number(id));
    alert("Đã xoá bài đăng!");
    navigate("/admin/phongtro", { replace: true });
  } catch (e) {
    const status = e?.response?.status;
    const msg =
      e?.response?.data?.message ||
      e?.response?.data?.error ||
      e?.message ||
      "Lỗi không xác định";
    console.error("Xoá bài đăng lỗi:", e);
    alert(`Xoá bài đăng thất bại (${status || "500"}): ${msg}`);
  }
};

  // reset slide khi đổi phòng
  useEffect(() => {
    setCurrentImageIndex(0);
  }, [id, normImages.length]);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="inline-flex items-center px-4 py-2 rounded-lg bg-gray-100 text-gray-600">
          Đang tải dữ liệu…
        </div>
      </div>
    );
  }
  if (!product) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Không tìm thấy phòng trọ</h2>
        <p className="text-gray-600 mb-6">ID: {id}</p>
        <Link to="/" className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600">
          Quay về trang chủ
        </Link>
      </div>
    );
  }

  const handleFavorite = () => {
    if (!user) {
      openSignIn({ redirectUrl: window.location.pathname });
      return;
    }
    const wasFav = isFavorite(product.id);
    setTriggerHeartAnimation(!wasFav);
    toggleFavorite(product);
    showFavorite(
      wasFav ? "Đã xóa khỏi yêu thích!" : "Đã thêm vào yêu thích!",
      `${product.title} ${wasFav ? "đã bị xóa khỏi" : "đã được lưu vào"} danh sách yêu thích.`,
      3000
    );
  };
  const handleSaveFavorite = () => {
    if (!user) {
      openSignIn({ redirectUrl: window.location.pathname });
      return;
    }
    const wasFav = isFavorite(product.id);
    toggleFavorite(product);
    showSuccess(
      wasFav ? "Đã bỏ lưu tin!" : "Đã lưu tin!",
      wasFav ? "Phòng trọ đã bị xóa khỏi danh sách yêu thích." : "Phòng trọ đã được thêm vào danh sách yêu thích.",
      2500
    );
  };

  const getHeartButtonPosition = () => {
    if (heartButtonRef.current) {
      const rect = heartButtonRef.current.getBoundingClientRect();
      return { x: (rect.left / window.innerWidth) * 100, y: (rect.top / window.innerHeight) * 100 };
    }
    return { x: 50, y: 20 };
  };

  const prevImage = () =>
    setCurrentImageIndex((i) => (i === 0 ? normImages.length - 1 : i - 1));
  const nextImage = () =>
    setCurrentImageIndex((i) => (i === normImages.length - 1 ? 0 : i + 1));

  return (
    <div className="bg-gray-50 min-h-screen">
      <HeartAnimation
        triggerAnimation={triggerHeartAnimation}
        targetPosition={getHeartButtonPosition()}
        onAnimationComplete={() => setTriggerHeartAnimation(false)}
      />

      {/* Header */}
      <div className="bg-white shadow-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center text-blue-500 hover:text-blue-600"
            >
              <FaArrowLeft className="mr-2" /> Quay lại
            </button>
            <button
              ref={heartButtonRef}
              onClick={() => {
                handleFavorite();
                navigate("/favorites");
              }}
              className={`p-2 rounded-full transition-all duration-300 ${
                isFavorite(product.id)
                  ? "bg-red-500 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-red-50 hover:text-red-500"
              }`}
              title={isFavorite(product.id) ? "Xem danh sách yêu thích" : "Thêm vào yêu thích"}
            >
              <FaHeart />
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Trái: Hình & mô tả */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md overflow-hidden mb-6">
              <div className="relative">
                {normImages.length > 0 ? (
                  <img
                    src={normImages[currentImageIndex]}
                    alt={product.title}
                    className="w-full h-96 object-contain bg-gray-100"
                    style={{ maxHeight: "500px", objectFit: "contain", objectPosition: "center" }}
                  />
                ) : (
                  <div className="w-full h-96 bg-gray-100 flex items-center justify-center text-gray-500">
                    Chưa có hình ảnh
                  </div>
                )}

                {normImages.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/60 text-white p-3 rounded-full hover:bg-black/80"
                    >
                      <FaChevronLeft size={18} />
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/60 text-white p-3 rounded-full hover:bg-black/80"
                    >
                      <FaChevronRight size={18} />
                    </button>
                  </>
                )}

                <div className="absolute top-4 right-4 bg-yellow-400 text-white px-3 py-1 rounded-full text-sm font-medium shadow-lg">
                  <FaStar className="inline mr-1" /> {product.rating}
                </div>

                {normImages.length > 0 && (
                  <div className="absolute bottom-4 left-4 bg-black/60 text-white px-3 py-1 rounded-full text-sm">
                    {currentImageIndex + 1} / {normImages.length}
                  </div>
                )}
              </div>

              {normImages.length > 1 && (
                <div className="p-4">
                  <div className="flex space-x-3 overflow-x-auto pb-2">
                    {normImages.map((img, i) => (
                      <button
                        key={i}
                        onClick={() => setCurrentImageIndex(i)}
                        className={`flex-shrink-0 w-24 h-24 rounded-lg overflow-hidden border-3 transition-all ${
                          i === currentImageIndex
                            ? "border-blue-500 shadow-lg scale-105"
                            : "border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        <img src={img} alt={`${product.title} ${i + 1}`} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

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

              <div className="mb-6">
                <h3 className="text-xl font-semibold mb-3">Mô tả</h3>
                <p className="text-gray-700 leading-relaxed">{product.description}</p>
              </div>

              <div className="mb-6">
                <h3 className="text-xl font-semibold mb-4">Tiện nghi</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {normAmenities.map((a, i) => (
                    <div key={i} className="flex items-center text-gray-700 bg-green-50 p-3 rounded-lg">
                      <FaCheckCircle className="text-green-500 mr-3" />
                      <span className="text-sm">{a.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Phải: Liên hệ & giá */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
              <div className="text-center mb-6">
                <div className="text-3xl font-bold text-blue-600 mb-2">
                  <FaTag className="inline mr-2" />
                  {product.price}
                </div>
              </div>

              <div className="border-t pt-6 mb-6">
                <h4 className="font-semibold mb-4 flex items-center">
                  <FaUser className="mr-2 text-gray-500" />
                  Thông tin liên hệ
                </h4>
                <div className="space-y-3 text-sm text-gray-600">
                  <div className="flex items-center p-2 bg-gray-50 rounded">
                    <FaUser className="mr-3 text-gray-400" />
                    <div>
                      <div className="font-medium text-gray-800">{normContact.owner}</div>
                      <div className="text-xs text-gray-500">Chủ trọ</div>
                    </div>
                  </div>
                  <div className="flex items-center p-2 bg-gray-50 rounded">
                    <FaPhone className="mr-3 text-green-500" />
                    <div>
                      <div className="font-medium text-gray-800">{normContact.phone}</div>
                      <div className="text-xs text-gray-500">Điện thoại</div>
                    </div>
                  </div>
                  <div className="flex items-center p-2 bg-gray-50 rounded">
                    <FaEnvelope className="mr-3 text-blue-500" />
                    <div>
                      <div className="font-medium text-gray-800">{normContact.email}</div>
                      <div className="text-xs text-gray-500">Email</div>
                    </div>
                  </div>
                  <div className="flex items-center p-2 bg-gray-50 rounded">
                    <FaCalendarAlt className="mr-3 text-purple-500" />
                    <div>
                      <div className="font-medium text-gray-800">{normContact.createdAt}</div>
                      <div className="text-xs text-gray-500">Ngày đăng</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <a
                  href={`tel:${normContact.phone}`}
                  className="w-full bg-green-500 text-white py-3 px-4 rounded-lg font-medium hover:bg-green-600 flex items-center justify-center"
                >
                  <FaPhone className="mr-2" /> Gọi điện thoại
                </a>
                <a
                  href={`mailto:${normContact.email}`}
                  className="w-full bg-purple-500 text-white py-3 px-4 rounded-lg font-medium hover:bg-purple-600 flex items-center justify-center"
                >
                  <FaEnvelope className="mr-2" /> Gửi email
                </a>
                <button
                  onClick={handleSaveFavorite}
                  className={`w-full py-3 px-4 rounded-lg font-medium border flex items-center justify-center ${
                    isFavorite(product.id)
                      ? "bg-red-50 text-red-600 border-red-300 hover:bg-red-100"
                      : "border-gray-300 text-gray-700 hover:bg-gray-50"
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

              {/* ✅ Nút xoá chỉ hiện với admin + id số */}
              {canDelete && (
                <button
                  onClick={handleDelete}
                  className="mt-3 w-full py-3 px-4 rounded-lg font-medium bg-red-600 text-white hover:bg-red-700 flex items-center justify-center"
                >
                  <FaTrash className="mr-2" />
                  Xóa bài đăng (Admin)
                </button>
              )}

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
            {list
              .filter((r) => String(r.id) !== String(product.id))
              .slice(0, 3)
              .map((r) => (
                <Link
                  to={`/product/${r.id}`}
                  key={r.id}
                  className="bg-white rounded-lg shadow-md overflow-hidden hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="relative">
                    <img src={r.thumbnail} alt={r.title} className="w-full h-48 object-cover" />
                    <div className="absolute top-2 right-2 bg-yellow-400 text-white px-2 py-1 rounded text-sm font-medium">
                      <FaStar className="inline mr-1" /> {r.rating}
                    </div>
                    <div className="absolute bottom-2 left-2 bg-blue-500 text-white px-2 py-1 rounded text-sm font-medium">
                      <FaTag className="inline mr-1" /> {r.price}
                    </div>
                  </div>
                  <div className="p-4">
                    <h4 className="font-bold text-lg mb-2">{r.title}</h4>
                    <p className="text-gray-600 mb-3 flex items-center">
                      <FaMapMarkerAlt className="text-red-500 mr-2" /> {r.location}
                    </p>
                    <div className="flex flex-wrap gap-2 text-sm text-gray-700">
                      {r.area && (
                        <span className="bg-gray-100 px-2 py-1 rounded flex items-center">
                          <FaRulerCombined className="mr-1 text-blue-500" /> {r.area}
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
}
