// Nhận ảnh từ input
const handleImageUpload = (e) => {
  const files = Array.from(e.target.files || []);
  if (!files.length) return;

  const onlyImages = files.filter((f) => f.type.startsWith("image/"));
  const newItems = onlyImages.map((f) => ({ file: f, preview: URL.createObjectURL(f) }));

  setImages((prev) => [...prev, ...newItems]);
  setPreviewImages((prev) => [...prev, ...newItems.map((i) => i.preview)]);

  // Cho phép chọn trùng ảnh lần sau
  e.target.value = null;
};

// Kéo-thả
const handleDragOver = (e) => e.preventDefault();
const handleDrop = (e) => {
  e.preventDefault();
  const files = Array.from(e.dataTransfer.files || []).filter((f) => f.type.startsWith("image/"));
  if (!files.length) return;

  const newItems = files.map((f) => ({ file: f, preview: URL.createObjectURL(f) }));
  setImages((prev) => [...prev, ...newItems]);
  setPreviewImages((prev) => [...prev, ...newItems.map((i) => i.preview)]);
};

// Xoá 1 ảnh
const removeImage = (idx) => {
  setImages((prev) => {
    const copy = [...prev];
    const [removed] = copy.splice(idx, 1);
    if (removed?.preview) URL.revokeObjectURL(removed.preview);
    return copy;
  });
  setPreviewImages((prev) => prev.filter((_, i) => i !== idx));
};

// Xoá tất cả
const clearAllImages = () => {
  images.forEach((it) => it.preview && URL.revokeObjectURL(it.preview));
  setImages([]);
  setPreviewImages([]);
};
