package com.Nhom2.Room_management_project.entity;

import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

@Entity
@Table(name = "bai_dang")
public class BaiDang {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @OneToMany(
        mappedBy = "baiDang",
        cascade = CascadeType.ALL,
        orphanRemoval = true,
        fetch = FetchType.LAZY
    )
    @JsonManagedReference
    private List<HinhAnhBaiDang> hinhAnhs = new ArrayList<>();

    @Column(name = "ma_phong", length = 10)  private String maPhong;
    @Column(name = "ma_khu", length = 10)    private String maKhu;
    @Column(name = "ten_phong", length = 255) private String tenPhong;
    @Column(name = "dia_chi", length = 255)   private String diaChi;
    @Column(name = "kich_thuoc", length = 255) private String kichThuoc;
    @Column(name = "loai_phong", length = 255) private String loaiPhong;
    @Column(name = "wc_rieng")                 private Boolean wcRieng;
    @Column(name = "mo_ta", columnDefinition = "TEXT") private String moTa;
    @Column(name = "tien_nghi", length = 255)  private String tienNghi;
    @Column(name = "gia_tien")                 private Integer giaTien;
    @Column(name = "ten_nguoi_lien_he", length = 100) private String tenNguoiLienHe;
    @Column(name = "so_dien_thoai", length = 255)      private String soDienThoai;
    @Column(name = "email", length = 255)              private String email;
    @Column(name = "trang_thai", length = 255)         private String trangThai;
    @Column(name = "ngay_dang")                        private LocalDate ngayDang;
    @Column(name = "ten_nguoi_dang", length = 255)     private String tenNguoiDang;

    @PrePersist
    protected void onCreate() {
        if (ngayDang == null) ngayDang = LocalDate.now();
    }

    // ===== Helpers 2 chiều =====
    public void addHinhAnh(HinhAnhBaiDang img) {
        if (img == null) return;
        hinhAnhs.add(img);
        img.setBaiDang(this);
    }
    public void removeHinhAnh(HinhAnhBaiDang img) {
        if (img == null) return;
        hinhAnhs.remove(img);
        img.setBaiDang(null);
    }

    // ===== Getters =====
    public Integer getId() { return id; }
    public List<HinhAnhBaiDang> getHinhAnhs() { return hinhAnhs; }
    public String getMaPhong() { return maPhong; }
    public String getMaKhu() { return maKhu; }
    public String getTenPhong() { return tenPhong; }
    public String getDiaChi() { return diaChi; }
    public String getKichThuoc() { return kichThuoc; }
    public String getLoaiPhong() { return loaiPhong; }
    public Boolean getWcRieng() { return wcRieng; }
    public String getMoTa() { return moTa; }
    public String getTienNghi() { return tienNghi; }
    public Integer getGiaTien() { return giaTien; }
    public String getTenNguoiLienHe() { return tenNguoiLienHe; }
    public String getSoDienThoai() { return soDienThoai; }
    public String getEmail() { return email; }
    public String getTrangThai() { return trangThai; }
    public LocalDate getNgayDang() { return ngayDang; }
    public String getTenNguoiDang() { return tenNguoiDang; }

    // ===== Setters =====
    public void setId(Integer id) { this.id = id; }
    public void setHinhAnhs(List<HinhAnhBaiDang> hinhAnhs) { this.hinhAnhs = hinhAnhs; }
    public void setMaPhong(String maPhong) { this.maPhong = maPhong; }
    public void setMaKhu(String maKhu) { this.maKhu = maKhu; }
    public void setTenPhong(String tenPhong) { this.tenPhong = tenPhong; }
    public void setDiaChi(String diaChi) { this.diaChi = diaChi; }
    public void setKichThuoc(String kichThuoc) { this.kichThuoc = kichThuoc; }
    public void setLoaiPhong(String loaiPhong) { this.loaiPhong = loaiPhong; }
    public void setWcRieng(Boolean wcRieng) { this.wcRieng = wcRieng; }
    public void setMoTa(String moTa) { this.moTa = moTa; }
    public void setTienNghi(String tienNghi) { this.tienNghi = tienNghi; }
    public void setGiaTien(Integer giaTien) { this.giaTien = giaTien; }
    public void setTenNguoiLienHe(String tenNguoiLienHe) { this.tenNguoiLienHe = tenNguoiLienHe; }
    public void setSoDienThoai(String soDienThoai) { this.soDienThoai = soDienThoai; }
    public void setEmail(String email) { this.email = email; }
    public void setTrangThai(String trangThai) { this.trangThai = trangThai; }
    public void setNgayDang(LocalDate ngayDang) { this.ngayDang = ngayDang; }
    public void setTenNguoiDang(String tenNguoiDang) { this.tenNguoiDang = tenNguoiDang; }

    // ===== equals/hashCode =====
    @Override public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof BaiDang)) return false;
        BaiDang that = (BaiDang) o;
        return id != null && Objects.equals(id, that.id);
    }
    @Override public int hashCode() { return getClass().hashCode(); }
}
