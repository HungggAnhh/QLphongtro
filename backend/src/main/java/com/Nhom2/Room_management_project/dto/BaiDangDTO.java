package com.Nhom2.Room_management_project.dto;

import com.fasterxml.jackson.annotation.JsonAlias;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

@JsonIgnoreProperties(ignoreUnknown = true)
public class BaiDangDTO {

    // Hỗ trợ cả "maPhong", "ma_phong", và key cũ "maPt"
    @JsonAlias({"maPhong", "ma_phong", "maPt"})
    private String maPhong;

    @JsonAlias({"maKhu", "ma_khu"})
    private String maKhu;

    @JsonAlias({"idNguoiDung", "id_nguoi_dung"})
    private Long idNguoiDung;

    @JsonAlias({"tenPhong", "ten_phong"})
    private String tenPhong;

    @JsonAlias({"diaChi", "dia_chi"})
    private String diaChi;

    @JsonAlias({"kichThuoc", "kich_thuoc"})
    private String kichThuoc;

    @JsonAlias({"loaiPhong", "loai_phong"})
    private String loaiPhong;

    @JsonAlias({"wcRieng", "wc_rieng"})
    private boolean wcRieng;

    @JsonAlias({"moTa", "mo_ta"})
    private String moTa;

    @JsonAlias({"tienNghi", "tien_nghi"})
    private String tienNghi;

    @JsonAlias({"giaTien", "gia_tien"})
    private int giaTien;

    // Entity có cả "ten_nguoi_lien_he" và "ten_nguoi_dang"
    // DTO nhận cả hai, Mapper sẽ ưu tiên tenNguoiLienHe nếu có, ngược lại dùng tenNguoiDang
    @JsonAlias({"tenNguoiLienHe", "ten_nguoi_lien_he"})
    private String tenNguoiLienHe;

    @JsonAlias({"tenNguoiDang", "ten_nguoi_dang"})
    private String tenNguoiDang;

    @JsonAlias({"soDienThoai", "so_dien_thoai"})
    private String soDienThoai;

    @JsonAlias({"email"})
    private String email;

    @JsonAlias({"trangThai", "trang_thai"})
    private String trangThai;

    public BaiDangDTO() {
    }

    public BaiDangDTO(
            String maPhong,
            String maKhu,
            Long idNguoiDung,
            String tenPhong,
            String diaChi,
            String kichThuoc,
            String loaiPhong,
            boolean wcRieng,
            String moTa,
            String tienNghi,
            int giaTien,
            String tenNguoiLienHe,
            String tenNguoiDang,
            String soDienThoai,
            String email,
            String trangThai
    ) {
        this.maPhong = maPhong;
        this.maKhu = maKhu;
        this.idNguoiDung = idNguoiDung;
        this.tenPhong = tenPhong;
        this.diaChi = diaChi;
        this.kichThuoc = kichThuoc;
        this.loaiPhong = loaiPhong;
        this.wcRieng = wcRieng;
        this.moTa = moTa;
        this.tienNghi = tienNghi;
        this.giaTien = giaTien;
        this.tenNguoiLienHe = tenNguoiLienHe;
        this.tenNguoiDang = tenNguoiDang;
        this.soDienThoai = soDienThoai;
        this.email = email;
        this.trangThai = trangThai;
    }

    // ===== Getters / Setters =====
    public String getMaPhong() { return maPhong; }
    public void setMaPhong(String maPhong) { this.maPhong = maPhong; }

    public String getMaKhu() { return maKhu; }
    public void setMaKhu(String maKhu) { this.maKhu = maKhu; }

    public Long getIdNguoiDung() { return idNguoiDung; }
    public void setIdNguoiDung(Long idNguoiDung) { this.idNguoiDung = idNguoiDung; }

    public String getTenPhong() { return tenPhong; }
    public void setTenPhong(String tenPhong) { this.tenPhong = tenPhong; }

    public String getDiaChi() { return diaChi; }
    public void setDiaChi(String diaChi) { this.diaChi = diaChi; }

    public String getKichThuoc() { return kichThuoc; }
    public void setKichThuoc(String kichThuoc) { this.kichThuoc = kichThuoc; }

    public String getLoaiPhong() { return loaiPhong; }
    public void setLoaiPhong(String loaiPhong) { this.loaiPhong = loaiPhong; }

    public boolean isWcRieng() { return wcRieng; }
    public void setWcRieng(boolean wcRieng) { this.wcRieng = wcRieng; }

    public String getMoTa() { return moTa; }
    public void setMoTa(String moTa) { this.moTa = moTa; }

    public String getTienNghi() { return tienNghi; }
    public void setTienNghi(String tienNghi) { this.tienNghi = tienNghi; }

    public int getGiaTien() { return giaTien; }
    public void setGiaTien(int giaTien) { this.giaTien = giaTien; }

    public String getTenNguoiLienHe() { return tenNguoiLienHe; }
    public void setTenNguoiLienHe(String tenNguoiLienHe) { this.tenNguoiLienHe = tenNguoiLienHe; }

    public String getTenNguoiDang() { return tenNguoiDang; }
    public void setTenNguoiDang(String tenNguoiDang) { this.tenNguoiDang = tenNguoiDang; }

    public String getSoDienThoai() { return soDienThoai; }
    public void setSoDienThoai(String soDienThoai) { this.soDienThoai = soDienThoai; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getTrangThai() { return trangThai; }
    public void setTrangThai(String trangThai) { this.trangThai = trangThai; }

    // Giữ method getWcRieng() nếu bạn đang gọi từ code cũ
    public boolean getWcRieng() { return wcRieng; }
}
