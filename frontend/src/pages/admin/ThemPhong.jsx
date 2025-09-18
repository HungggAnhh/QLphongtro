import React, { useState, useEffect, useRef } from "react";
import BASE_URL from "../../config";
import { useNavigate } from "react-router-dom";
import {
  Home,
  MapPin,
  Ruler,
  Users,
  Wifi,
  Car,
  Shield,
  Tv,
  Snowflake,
  Fan,
  Refrigerator,
  Bed,
  Package,
  BookOpen,
  Camera,
  Save,
  Eye,
  DollarSign,
  Phone,
  Mail,
  User,
  Building,
  FileText,
  Settings,
  ChevronLeft,
  ChevronRight,
  Check,
  X,
} from "lucide-react";

// ✅ InputField tái sử dụng
const InputField = ({
  label,
  name,
  type = "text",
  placeholder,
  icon: Icon,
  required = false,
  options = [],
  value,
  onChange,
  rows = 4,
  className = "",
  disabled = false,
  error = "",
}) => {
  return (
    <div className={`space-y-2 ${className}`}>
      <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <div className="relative">
        {Icon && (
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 z-10">
            <Icon size={20} />
          </div>
        )}

        {type === "select" ? (
          <select
            name={name}
            value={value ?? ""}
            onChange={onChange}
            disabled={disabled}
            className={`w-full ${
              Icon ? "pl-12" : "pl-4"
            } pr-4 py-3 border-2 border-gray-200 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-900 dark:text-white transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${
              error
                ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                : ""
            }`}
          >
            {options.map((option, index) => (
              // 🔧 CHỈ SỬA KEY: dùng giá trị ổn định thay vì index
              <option
                key={`opt-${String(option?.value ?? option)}`}
                value={option.value || option}
              >
                {option.label || option}
              </option>
            ))}
          </select>
        ) : type === "textarea" ? (
          <textarea
            name={name}
            value={value ?? ""}
            onChange={onChange}
            placeholder={placeholder}
            rows={rows}
            disabled={disabled}
            className={`w-full ${
              Icon ? "pl-12" : "pl-4"
            } pr-4 py-3 border-2 border-gray-200 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-all duration-200 resize-none disabled:opacity-50 disabled:cursor-not-allowed ${
              error
                ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                : ""
            }`}
          />
        ) : (
          <input
            type={type}
            name={name}
            value={value ?? ""}
            onChange={onChange}
            placeholder={placeholder}
            disabled={disabled}
            className={`w-full ${
              Icon ? "pl-12" : "pl-4"
            } pr-4 py-3 border-2 border-gray-200 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${
              error
                ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                : ""
            }`}
          />
        )}
      </div>

      {error && <p className="text-sm text-red-500 mt-1">{error}</p>}
    </div>
  );
};

const handleSelectImages = (e) => {
  const files = Array.from(e.target.files || []);
  const next = files.map((f) => ({
    id: crypto.randomUUID(),          // ✅ id duy nhất
    file: f,
    preview: URL.createObjectURL(f),
  }));

  setImages((prev) => [...prev, ...next]);
  setPreviewImages((prev) => [...prev, ...next.map((x) => x.preview)]);
};

const ThemPhongTro = () => {
  // ====== STATE ======
  const [formData, setFormData] = useState({
    ma_phong: "",
    ma_khu: "",
    ten_phong: "",
    dia_chi: "",
    kich_thuoc: "",
    loai_phong: "Phòng đơn",
    wc_rieng: false,
    mo_ta: "",
    gia_tien: "",
    ten_nguoi_lien_he: "",
    so_dien_thoai: "",
    email: "",
    trang_thai: "draft",
  });
  const submittingRef = useRef(false);
  const navigate = useNavigate();
  const [selectedAmenities, setSelectedAmenities] = useState([]);
  const [images, setImages] = useState([]); // [{file, id, preview}]
  const [previewImages, setPreviewImages] = useState([]); // ["blob:/..."]
  const [isLoading, setIsLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);

  // ====== DATA MẪU ======
  const khuData = [
    { MaKhu: "K001", TenKhu: "Khu A", GiaTien: 2500000 },
    { MaKhu: "K002", TenKhu: "Khu B", GiaTien: 3000000 },
    { MaKhu: "K003", TenKhu: "Khu C", GiaTien: 2800000 },
    { MaKhu: "K004", TenKhu: "Khu D", GiaTien: 3200000 },
    { MaKhu: "K005", TenKhu: "Khu E", GiaTien: 2700000 },
  ];

  const tienNghiData = [
    { id: 1, ten_tien_nghi: "Máy lạnh", icon: Snowflake, nhom: "dien_tu" },
    { id: 2, ten_tien_nghi: "Quạt", icon: Fan, nhom: "dien_tu" },
    { id: 3, ten_tien_nghi: "Tivi", icon: Tv, nhom: "dien_tu" },
    { id: 4, ten_tien_nghi: "Tủ lạnh", icon: Refrigerator, nhom: "dien_tu" },
    { id: 6, ten_tien_nghi: "Giường", icon: Bed, nhom: "noi_that" },
    { id: 7, ten_tien_nghi: "Tủ quần áo", icon: Package, nhom: "noi_that" },
    { id: 8, ten_tien_nghi: "Bàn học", icon: BookOpen, nhom: "noi_that" },
    { id: 9, ten_tien_nghi: "WiFi", icon: Wifi, nhom: "tien_ich" },
    { id: 10, ten_tien_nghi: "Bãi đỗ xe", icon: Car, nhom: "tien_ich" },
    { id: 12, ten_tien_nghi: "An ninh 24/7", icon: Shield, nhom: "tien_ich" },
  ];

  const loaiPhongOptions = [
    "Phòng đơn",
    "Phòng đôi",
    "Phòng studio",
    "Phòng gia đình",
  ];

  // ====== EFFECT: dọn blob URL khi unmount / thay đổi ======
  useEffect(() => {
    return () => {
      // cleanup tất cả preview URL
      previewImages.forEach((src) => {
        try {
          URL.revokeObjectURL(src);
        } catch {}
      });
    };
  }, [previewImages]);

  // ====== HANDLERS ======
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Auto set giá tiền khi chọn Khu
  const handleKhuChange = (e) => {
    const maKhu = e.target.value;
    const khu = khuData.find((k) => k.MaKhu === maKhu);
    setFormData((prev) => ({
      ...prev,
      ma_khu: maKhu,
      gia_tien: khu ? String(khu.GiaTien) : "",
    }));
  };

  const handleAmenityToggle = (amenityId) => {
    setSelectedAmenities((prev) =>
      prev.includes(amenityId)
        ? prev.filter((id) => id !== amenityId)
        : [...prev, amenityId]
    );
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files || []).filter((f) =>
      f.type.startsWith("image/")
    );
    if (!files.length) return;

    const newImages = files.map((file) => ({
      file,
      id: Math.random().toString(36).slice(2),
      preview: URL.createObjectURL(file),
    }));

    setImages((prev) => [...prev, ...newImages]);
    setPreviewImages((prev) => [
      ...prev,
      ...newImages.map((img) => img.preview),
    ]);

    // cho phép up trùng ảnh lần sau
    e.target.value = null;
  };

  const handleDragOver = (e) => e.preventDefault();

  const handleDrop = (e) => {
    e.preventDefault();
    const files = Array.from(e.dataTransfer.files || []).filter((f) =>
      f.type.startsWith("image/")
    );
    if (!files.length) return;

    const newImages = files.map((file) => ({
      file,
      id: Math.random().toString(36).slice(2),
      preview: URL.createObjectURL(file),
    }));
    setImages((prev) => [...prev, ...newImages]);
    setPreviewImages((prev) => [
      ...prev,
      ...newImages.map((img) => img.preview),
    ]);
  };

  const removeImage = (index) => {
    setImages((prev) => {
      const copy = [...prev];
      const [removed] = copy.splice(index, 1);
      if (removed?.preview) {
        try {
          URL.revokeObjectURL(removed.preview);
        } catch {}
      }
      return copy;
    });
    setPreviewImages((prev) => prev.filter((_, i) => i !== index));
  };

  const clearAllImages = () => {
    previewImages.forEach((src) => {
      try {
        URL.revokeObjectURL(src);
      } catch {}
    });
    setImages([]);
    setPreviewImages([]);
  };

// ====== SUBMIT (khớp DTO hiện tại) ======
const handleSubmit = async (e) => {
  e?.preventDefault();

  // ⛔ chặn submit lần 2 khi request chưa xong
  if (submittingRef.current) return;
  submittingRef.current = true;

  setIsLoading(true);
  try {
    const baiDangData = {
      // DTO hiện tại dùng maPt (không phải maPhong)
      maPt: (formData.ma_phong || "").trim(),
      idNguoiDung: 1,

      tenPhong: (formData.ten_phong || "").trim(),
      diaChi: (formData.dia_chi || "").trim(),
      kichThuoc: (formData.kich_thuoc || "").trim(),
      loaiPhong: formData.loai_phong || "Phòng đơn",
      wcRieng: !!formData.wc_rieng,
      moTa: (formData.mo_ta || "").trim(),

      // tiện nghi dạng chuỗi
      tienNghi:
        Array.isArray(selectedAmenities) && selectedAmenities.length
          ? selectedAmenities.join(",")
          : "",

      giaTien: Number(formData.gia_tien || 0),

      // DTO hiện tại có "tenNguoiDang"
      tenNguoiDang: (formData.ten_nguoi_lien_he || "").trim(),
      soDienThoai: (formData.so_dien_thoai || "").trim(),
      email: (formData.email || "").trim(),
      trangThai: formData.trang_thai || "draft",
    };

    const formUpload = new FormData();
    formUpload.append(
      "data",
      new Blob([JSON.stringify(baiDangData)], { type: "application/json" })
    );
    (images || []).forEach((image) => {
      if (image?.file) formUpload.append("files", image.file, image.file.name || "upload.jpg");
    });

    const res = await fetch(`${BASE_URL}/api/bai-dang`, {
      method: "POST",
      body: formUpload,
    });

    if (!res.ok) {
      const err = await res.text().catch(() => "");
      console.error("POST /api/bai-dang failed:", err, baiDangData);
      throw new Error(err || "Có lỗi xảy ra khi gửi dữ liệu.");
    }

    const result = await res.json().catch(() => null);

    if (Array.isArray(result?.hinhAnhs)) {
      setPreviewImages(result.hinhAnhs.map((img) => `${BASE_URL}/uploads/${img.tenFileAnh}`));
    }

    alert("Đăng bài thành công!");

    // reset form
    setFormData({
      ma_phong: "",
      ma_khu: "",
      ten_phong: "",
      dia_chi: "",
      kich_thuoc: "",
      loai_phong: "Phòng đơn",
      wc_rieng: false,
      mo_ta: "",
      gia_tien: "",
      ten_nguoi_lien_he: "",
      so_dien_thoai: "",
      email: "",
      trang_thai: "draft",
    });
    setSelectedAmenities([]);
    clearAllImages();
    setCurrentStep(1);

    // ✅ Điều hướng về danh sách admin (không đụng đến state list => không bị nhân đôi)
    navigate("/admin/phongtro", { replace: true, state: { flash: "created" } });
  } catch (e) {
    console.error("Lỗi gửi bài đăng:", e);
    alert(e.message || "Đã xảy ra lỗi.");
  } finally {
    setIsLoading(false);
    submittingRef.current = false;
  }
};

  // ====== STEP NAV ======
  const handleNextStep = () => {
    if (currentStep < 3) setCurrentStep((s) => s + 1);
  };

  const handlePrevStep = () => {
    if (currentStep > 1) setCurrentStep((s) => s - 1);
  };

  const StepIndicator = () => (
    <div className="flex items-center justify-center space-x-4 mb-8">
      {[1, 2, 3].map((step) => (
        <div key={step} className="flex items-center">
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all duration-300 ${
              currentStep >= step
                ? "bg-indigo-600 text-white shadow-lg"
                : "bg-gray-200 text-gray-500"
            }`}
          >
            {currentStep > step ? <Check size={20} /> : step}
          </div>
          {step < 3 && (
            <div
              className={`w-16 h-1 mx-2 transition-all duration-300 ${
                currentStep > step ? "bg-indigo-600" : "bg-gray-200"
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );

  // ====== RENDER ======
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-indigo-900 dark:to-purple-900 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 dark:border-gray-700/50 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 p-8 text-center">
            <div className="flex items-center justify-center mb-4">
              <div className="p-4 bg-white/20 rounded-full backdrop-blur-sm">
                <Home size={32} className="text-white" />
              </div>
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">
              Thêm Phòng Trọ Mới
            </h1>
            <p className="text-white/80">Đăng tin cho thuê phòng trọ của bạn</p>
          </div>

          <div className="p-8">
            <StepIndicator />

            <div className="space-y-8">
              {/* Step 1: Thông tin cơ bản */}
              {currentStep === 1 && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-gray-800 dark:text-white flex items-center gap-3 mb-6">
                    <Building className="text-indigo-600" />
                    Thông tin cơ bản
                  </h2>

                  <div className="grid md:grid-cols-2 gap-6">
                    <InputField
                      label="Mã phòng"
                      name="ma_phong"
                      placeholder="VD: P006"
                      icon={Home}
                      required
                      value={formData.ma_phong}
                      onChange={handleInputChange}
                    />

                    <InputField
                      label="Khu"
                      name="ma_khu"
                      type="select"
                      icon={Building}
                      required
                      value={formData.ma_khu}
                      onChange={handleKhuChange}
                      options={[
                        { value: "", label: "Chọn khu" },
                        ...khuData.map((khu) => ({
                          value: khu.MaKhu,
                          label: `${khu.TenKhu} - ${khu.GiaTien.toLocaleString()}đ`,
                        })),
                      ]}
                    />

                    <InputField
                      label="Tên phòng"
                      name="ten_phong"
                      placeholder="VD: Phòng 103 - Khu A"
                      icon={Home}
                      required
                      value={formData.ten_phong}
                      onChange={handleInputChange}
                    />

                    <InputField
                      label="Loại phòng"
                      name="loai_phong"
                      type="select"
                      icon={Users}
                      value={formData.loai_phong}
                      onChange={handleInputChange}
                      options={loaiPhongOptions}
                    />

                    <InputField
                      label="Kích thước"
                      name="kich_thuoc"
                      placeholder="VD: 25m²"
                      icon={Ruler}
                      value={formData.kich_thuoc}
                      onChange={handleInputChange}
                    />

                    <InputField
                      label="Giá tiền (VNĐ)"
                      name="gia_tien"
                      type="number"
                      placeholder="VD: 2500000"
                      icon={DollarSign}
                      required
                      value={formData.gia_tien}
                      onChange={handleInputChange}
                    />
                  </div>

                  <InputField
                    label="Địa chỉ"
                    name="dia_chi"
                    placeholder="VD: 123 Nguyễn Văn Linh, Quận 7, TP.HCM"
                    icon={MapPin}
                    required
                    value={formData.dia_chi}
                    onChange={handleInputChange}
                  />

                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      id="wc_rieng"
                      name="wc_rieng"
                      checked={formData.wc_rieng}
                      onChange={handleInputChange}
                      className="w-5 h-5 text-indigo-600 bg-gray-100 border-gray-300 rounded focus:ring-indigo-500"
                    />
                    <label
                      htmlFor="wc_rieng"
                      className="text-sm font-medium text-gray-700 dark:text-gray-300"
                    >
                      Có WC riêng
                    </label>
                  </div>

                  <InputField
                    label="Mô tả chi tiết"
                    name="mo_ta"
                    type="textarea"
                    placeholder="Mô tả chi tiết về phòng trọ..."
                    icon={FileText}
                    value={formData.mo_ta}
                    onChange={handleInputChange}
                  />
                </div>
              )}

              {/* Step 2: Tiện nghi */}
              {currentStep === 2 && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-gray-800 dark:text-white flex items-center gap-3 mb-6">
                    <Settings className="text-indigo-600" />
                    Tiện nghi & Dịch vụ
                  </h2>

                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {tienNghiData.map((amenity) => {
                      const Icon = amenity.icon;
                      const isSelected = selectedAmenities.includes(amenity.id);

                      return (
                        <div
                          key={amenity.id}
                          onClick={() => handleAmenityToggle(amenity.id)}
                          className={`p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 hover:shadow-md ${
                            isSelected
                              ? "border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20"
                              : "border-gray-200 dark:border-gray-600 hover:border-indigo-300"
                          }`}
                        >
                          <div className="flex flex-col items-center text-center space-y-2">
                            <Icon
                              size={24}
                              className={
                                isSelected ? "text-indigo-600" : "text-gray-500"
                              }
                            />
                            <span
                              className={`text-sm font-medium ${
                                isSelected
                                  ? "text-indigo-700 dark:text-indigo-300"
                                  : "text-gray-700 dark:text-gray-300"
                              }`}
                            >
                              {amenity.ten_tien_nghi}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Step 3: Ảnh & Liên hệ */}
              {currentStep === 3 && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-gray-800 dark:text-white flex items-center gap-3 mb-6">
                    <Camera className="text-indigo-600" />
                    Ảnh & Liên hệ
                  </h2>

                  {/* Upload ảnh */}
                  <div className="space-y-4">
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                      Ảnh phòng trọ
                    </label>

                    <div
                      className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl p-6 text-center hover:border-indigo-400 transition-colors"
                      onDragOver={handleDragOver}
                      onDrop={handleDrop}
                    >
                      <input
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                        id="image-upload"
                      />

                      {/* Nhấn để chọn ảnh */}
                      <label htmlFor="image-upload" className="block cursor-pointer">
                        <div className="flex flex-col items-center justify-center space-y-2">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-10 w-10 text-gray-400"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={1.5}
                              d="M3 15a4 4 0 004 4h10a4 4 0 100-8h-1.26A8 8 0 103 15z"
                            />
                          </svg>
                          <p className="text-sm text-gray-600 dark:text-gray-300">
                            <span className="font-semibold text-indigo-600">
                              Bấm để chọn ảnh
                            </span>{" "}
                            hoặc kéo-thả vào đây
                          </p>
                          <p className="text-xs text-gray-500">
                            PNG, JPG, JPEG • có thể chọn nhiều ảnh
                          </p>
                        </div>
                      </label>

                      {/* Nút xoá tất cả */}
                      {images.length > 0 && (
                        <button
                          type="button"
                          onClick={clearAllImages}
                          className="mt-4 inline-flex items-center px-3 py-1.5 text-sm rounded-lg bg-red-50 text-red-600 hover:bg-red-100 dark:bg-red-900/20 dark:text-red-300"
                        >
                          Xoá tất cả ảnh đã chọn
                        </button>
                      )}
                    </div>

                    {/* Preview ảnh */}
                    {previewImages.length > 0 && (
                      <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                        {previewImages.map((src, idx) => (
                          <div
                            // 🔧 CHỈ SỬA KEY: bám theo id của ảnh thay vì index
                            key={`imgp-${images[idx]?.id ?? idx}`}
                            className="relative group rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700"
                          >
                            <img
                              src={src}
                              alt={`preview-${idx}`}
                              className="w-full h-32 object-cover"
                            />
                            <button
                              type="button"
                              onClick={() => removeImage(idx)}
                              className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity text-xs bg-black/60 text-white px-2 py-1 rounded inline-flex items-center gap-1"
                            >
                              <X size={14} /> Xoá
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Thông tin liên hệ */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <InputField
                      label="Tên người liên hệ"
                      name="ten_nguoi_lien_he"
                      placeholder="VD: Nguyễn Văn A"
                      icon={User}
                      required
                      value={formData.ten_nguoi_lien_he}
                      onChange={handleInputChange}
                    />

                    <InputField
                      label="Số điện thoại"
                      name="so_dien_thoai"
                      type="tel"
                      placeholder="VD: 0901234567"
                      icon={Phone}
                      required
                      value={formData.so_dien_thoai}
                      onChange={handleInputChange}
                    />

                    <div className="md:col-span-2">
                      <InputField
                        label="Email"
                        name="email"
                        type="email"
                        placeholder="VD: example@email.com"
                        icon={Mail}
                        value={formData.email}
                        onChange={handleInputChange}
                      />
                    </div>
                  </div>

                  {/* Trạng thái */}
                  <InputField
                    label="Trạng thái"
                    name="trang_thai"
                    type="select"
                    icon={Eye}
                    value={formData.trang_thai}
                    onChange={handleInputChange}
                    options={[
                      { value: "draft", label: "Nháp" },
                      { value: "published", label: "Đã xuất bản" },
                      { value: "hidden", label: "Ẩn" },
                    ]}
                  />
                </div>
              )}

              {/* Navigation buttons */}
              <div className="flex justify-between items-center pt-6 border-t border-gray-200 dark:border-gray-700">
                <button
                  type="button"
                  onClick={handlePrevStep}
                  disabled={currentStep === 1}
                  className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-200 ${
                    currentStep === 1
                      ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                      : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                  }`}
                >
                  <ChevronLeft size={20} />
                  Quay lại
                </button>

                {currentStep < 3 ? (
                  <button
                    type="button"
                    onClick={handleNextStep}
                    className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition-all duration-200"
                  >
                    Tiếp theo
                    <ChevronRight size={20} />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={isLoading}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-200 ${
                      isLoading
                        ? "bg-gray-400 text-white cursor-not-allowed"
                        : "bg-green-600 text-white hover:bg-green-700"
                    }`}
                  >
                    {isLoading ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                        Đang xử lý...
                      </>
                    ) : (
                      <>
                        <Save size={20} />
                        Thêm phòng trọ
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThemPhongTro;
