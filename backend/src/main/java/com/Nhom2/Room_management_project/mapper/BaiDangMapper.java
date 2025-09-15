// Ví dụ trong BaiDangMapper.java
public BaiDang toEntity(BaiDangDTO dto) {
    BaiDang e = new BaiDang();
    e.setMaPhong(dto.getMaPhong());
    e.setMaKhu(dto.getMaKhu());

    e.setTenPhong(dto.getTenPhong());
    e.setDiaChi(dto.getDiaChi());
    e.setKichThuoc(dto.getKichThuoc());
    e.setLoaiPhong(dto.getLoaiPhong());
    e.setWcRieng(dto.isWcRieng());
    e.setMoTa(dto.getMoTa());
    e.setTienNghi(dto.getTienNghi());
    e.setGiaTien(dto.getGiaTien());

    // Ưu tiên tên người liên hệ; nếu null, dùng tên người đăng (tuỳ nghiệp vụ của bạn)
    String tenLH = dto.getTenNguoiLienHe();
    if (tenLH == null || tenLH.isBlank()) {
        tenLH = dto.getTenNguoiDang();
    }
    e.setTenNguoiLienHe(tenLH);
    e.setTenNguoiDang(dto.getTenNguoiDang());

    e.setSoDienThoai(dto.getSoDienThoai());
    e.setEmail(dto.getEmail());
    e.setTrangThai(dto.getTrangThai());
    // ngayDang để @PrePersist tự set nếu muốn

    return e;
}
