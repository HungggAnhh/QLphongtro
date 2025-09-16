package com.Nhom2.Room_management_project.entity;

import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

@Entity
@Table(name = "bai_dang")
public class HinhAnhBaiDang {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    // ===== Quan hệ ảnh bài đăng (DUY NHẤT) =====
    @OneToMany(
        mappedBy = "baiDang",
        cascade = CascadeType.ALL,
        orphanRemoval = true,
        fetch = FetchType.LAZY
    )
    @JsonManagedReference // cặp với @JsonBackReference ở HinhAnh.baiDang
    private List<HinhAnhBaiDang> hinhAnhs = new ArrayList<>();

    // ===== Các field bổ sung / sẵn có =====
    @Column(name = "ma_phong", length = 50)
    private String maPhong;

    @Column(name = "ma_khu", length = 50)
    private String maKhu;

    @Column(name = "ten_phong", length = 255)
    private String tenPhong;

    @Column(name = "dia_chi", length = 500)
    private String diaChi;

    @Column(name = "kich_thuoc", length = 50)
    private String kichThuoc;

    @Column(name = "loai_phong", length = 100)
    private String loaiPhong;

    @Column(name = "wc_rieng")
    private boolean wcRieng;

    @Column(name = "mo_ta", columnDefinition = "TEXT")
    private String moTa;

    @Column(name = "tien_nghi", length = 1000)
    private String tienNghi;

    @Column(name = "gia_tien")
    private int giaTien;

    @Column(name = "ten_nguoi_lien_he", length = 255)
    private String tenNguoiLienHe;

    @Column(name = "so_dien_thoai", length = 30)
    private String soDienThoai;

    @Column(name = "email", length = 255)
    private String email;

    @Column(name = "ngay_dang")
    private LocalDate ngayDang;

    @Column(name = "trang_thai", length = 50)
    private String trangThai;

    // nếu còn dùng cho mapping cũ
    @Column(name = "ten_nguoi_dang", length = 255)
    private String tenNguoiDang;

    public HinhAnhBaiDang() {}

    public HinhAnhBaiDang(String maPhong, String maKhu, String tenPhong, String diaChi,
                   String kichThuoc, String loaiPhong, boolean wcRieng, String moTa,
                   String tienNghi, int giaTien, String tenNguoiLienHe, String soDienThoai,
                   String email, LocalDate ngayDang, String trangThai, String tenNguoiDang) {
        this.maPhong = maPhong;
        this.maKhu = maKhu;
        this.tenPhong = tenPhong;
        this.diaChi = diaChi;
        this.kichThuoc = kichThuoc;
        this.loaiPhong = loaiPhong;
        this.wcRieng = wcRieng;
        this.moTa = moTa;
        this.tienNghi = tienNghi;
        this.giaTien = giaTien;
        this.tenNguoiLienHe = tenNguoiLienHe;
        this.soDienThoai = soDienThoai;
        this.email = email;
        this.ngayDang = ngayDang;
        this.trangThai = trangThai;
        this.tenNguoiDang = tenNguoiDang;
    }

    @PrePersist
    protected void onCreate() {
        if (ngayDang == null) ngayDang = LocalDate.now();
    }

    // ===== Helpers giữ quan hệ 2 chiều =====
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

    // ===== Getters / Setters =====
    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }

    public List<HinhAnhBaiDang> getHinhAnhs() { return hinhAnhs; }
    public void setHinhAnhs(List<HinhAnhBaiDang> hinhAnhs) { this.hinhAnhs = hinhAnhs; }

    public String getMaPhong() { return maPhong; }
    public void setMaPhong(String maPhong) { this.maPhong = maPhong; }

    public String getMaKhu() { return maKhu; }
    public void setMaKhu(String maKhu) { this.maKhu = maKhu; }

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

    public String getSoDienThoai() { return soDienThoai; }
    public void setSoDienThoai(String soDienThoai) { this.soDienThoai = soDienThoai; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public LocalDate getNgayDang() { return ngayDang; }
    public void setNgayDang(LocalDate ngayDang) { this.ngayDang = ngayDang; }

    public String getTrangThai() { return trangThai; }
    public void setTrangThai(String trangThai) { this.trangThai = trangThai; }

    public String getTenNguoiDang() { return tenNguoiDang; }
    public void setTenNguoiDang(String tenNguoiDang) { this.tenNguoiDang = tenNguoiDang; }

    // ===== equals/hashCode theo id =====
    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof HinhAnhBaiDang)) return false;
        HinhAnhBaiDang that = (HinhAnhBaiDang) o;
        return id != null && Objects.equals(id, that.id);
    }
    @Override
    public int hashCode() { return getClass().hashCode(); }
}
