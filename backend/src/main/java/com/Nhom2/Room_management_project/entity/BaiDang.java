package com.Nhom2.Room_management_project.entity;

import java.time.LocalDate;
import java.util.List;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;

@Entity
@Table(name = "bai_dang")
public class BaiDang {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;
    
   @OneToMany(mappedBy = "baiDang", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<HinhAnhBaiDang> hinhAnhs;


    @Column(name = "ten_phong")
    private String tenPhong;

    @Column(name = "dia_chi")
    private String diaChi;

    @Column(name = "kich_thuoc")
    private String kichThuoc;

    @Column(name = "loai_phong")
    private String loaiPhong;

    @Column(name = "wc_rieng")
    private boolean wcRieng;

    @Column(name = "mo_ta", columnDefinition = "TEXT")
    private String moTa;

    @Column(name = "tien_nghi")
    private String tienNghi;

    @Column(name = "gia_tien")
    private int giaTien;

    @Column(name = "ten_nguoi_dang")
    private String tenNguoiDang;

    @Column(name = "so_dien_thoai")
    private String soDienThoai;

    @Column(name = "email")
    private String email;

    @Column(name = "ngay_dang")
    private LocalDate ngayDang;

    @Column(name = "trang_thai")
    private String trangThai;

    public BaiDang() {
    }

    public BaiDang(String diaChi, String email, int giaTien, int id, String kichThuoc, String loaiPhong, String moTa, LocalDate ngayDang, String soDienThoai, String tenNguoiDang, String tenPhong, String tienNghi, String trangThai, boolean wcRieng) {
        this.diaChi = diaChi;
        this.email = email;
        this.giaTien = giaTien;
        this.id = id;
        this.kichThuoc = kichThuoc;
        this.loaiPhong = loaiPhong;
        this.moTa = moTa;
        this.ngayDang = ngayDang;
        this.soDienThoai = soDienThoai;
        this.tenNguoiDang = tenNguoiDang;
        this.tenPhong = tenPhong;
        this.tienNghi = tienNghi;
        this.trangThai = trangThai;
        this.wcRieng = wcRieng;
    }

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public List<HinhAnhBaiDang> getHinhAnhs() {
    return hinhAnhs;
}

public void setHinhAnhs(List<HinhAnhBaiDang> hinhAnhs) {
    this.hinhAnhs = hinhAnhs;
}

    public String getTenPhong() {
        return tenPhong;
    }

    public void setTenPhong(String tenPhong) {
        this.tenPhong = tenPhong;
    }

    public String getDiaChi() {
        return diaChi;
    }

    public void setDiaChi(String diaChi) {
        this.diaChi = diaChi;
    }

    public String getKichThuoc() {
        return kichThuoc;
    }

    public void setKichThuoc(String kichThuoc) {
        this.kichThuoc = kichThuoc;
    }

    public String getLoaiPhong() {
        return loaiPhong;
    }

    public void setLoaiPhong(String loaiPhong) {
        this.loaiPhong = loaiPhong;
    }

    public boolean isWcRieng() {
        return wcRieng;
    }

    public void setWcRieng(boolean wcRieng) {
        this.wcRieng = wcRieng;
    }

    public String getMoTa() {
        return moTa;
    }

    public void setMoTa(String moTa) {
        this.moTa = moTa;
    }

    public String getTienNghi() {
        return tienNghi;
    }

    public void setTienNghi(String tienNghi) {
        this.tienNghi = tienNghi;
    }

    public int getGiaTien() {
        return giaTien;
    }

    public void setGiaTien(int giaTien) {
        this.giaTien = giaTien;
    }

    public String getTenNguoiDang() {
        return tenNguoiDang;
    }

    public void setTenNguoiDang(String tenNguoiDang) {
        this.tenNguoiDang = tenNguoiDang;
    }

    public String getSoDienThoai() {
        return soDienThoai;
    }

    public void setSoDienThoai(String soDienThoai) {
        this.soDienThoai = soDienThoai;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public LocalDate getNgayDang() {
        return ngayDang;
    }

    public void setNgayDang(LocalDate ngayDang) {
        this.ngayDang = ngayDang;
    }

    public String getTrangThai() {
        return trangThai;
    }

    public void setTrangThai(String trangThai) {
        this.trangThai = trangThai;
    }

    
}
