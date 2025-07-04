/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.entity;


import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Temporal;
import jakarta.persistence.TemporalType;

@Entity
@Table(name = "thong_tin_thanh_toan")
public class ThongTinThanhToan {

    @Id
    @Column(name = "ma_tt", length = 10)
    private String maTt;

    @Column(name = "ma_kt", length = 10)
    private String maKt;

    @Column(name = "ma_pt", length = 10)
    private String maPt;

    @Column(name = "thang_nam")
    @Temporal(TemporalType.DATE)
    private Date thangNam;

    @Column(name = "tien_phong")
    private Integer tienPhong;

    @Column(name = "tien_dien")
    private Integer tienDien;

    @Column(name = "tien_nuoc")
    private Integer tienNuoc;

    @Column(name = "tien_dich_vu")
    private Integer tienDichVu;

    @Column(name = "tong_tien")
    private Integer tongTien;

    @Column(name = "da_thanh_toan")
    private Boolean daThanhToan;

    @Column(name = "ngay_thanh_toan")
    @Temporal(TemporalType.DATE)
    private Date ngayThanhToan;

    public ThongTinThanhToan() {
    }

    public ThongTinThanhToan(String maTt, String maKt, String maPt, Date thangNam, Integer tienPhong, Integer tienDien, Integer tienNuoc, Integer tienDichVu, Integer tongTien, Boolean daThanhToan, Date ngayThanhToan) {
        this.maTt = maTt;
        this.maKt = maKt;
        this.maPt = maPt;
        this.thangNam = thangNam;
        this.tienPhong = tienPhong;
        this.tienDien = tienDien;
        this.tienNuoc = tienNuoc;
        this.tienDichVu = tienDichVu;
        this.tongTien = tongTien;
        this.daThanhToan = daThanhToan;
        this.ngayThanhToan = ngayThanhToan;
    }

    public String getMaTt() {
        return maTt;
    }

    public void setMaTt(String maTt) {
        this.maTt = maTt;
    }

    public String getMaKt() {
        return maKt;
    }

    public void setMaKt(String maKt) {
        this.maKt = maKt;
    }

    public String getMaPt() {
        return maPt;
    }

    public void setMaPt(String maPt) {
        this.maPt = maPt;
    }

    public Date getThangNam() {
        return thangNam;
    }

    public void setThangNam(Date thangNam) {
        this.thangNam = thangNam;
    }

    public Integer getTienPhong() {
        return tienPhong;
    }

    public void setTienPhong(Integer tienPhong) {
        this.tienPhong = tienPhong;
    }

    public Integer getTienDien() {
        return tienDien;
    }

    public void setTienDien(Integer tienDien) {
        this.tienDien = tienDien;
    }

    public Integer getTienNuoc() {
        return tienNuoc;
    }

    public void setTienNuoc(Integer tienNuoc) {
        this.tienNuoc = tienNuoc;
    }

    public Integer getTienDichVu() {
        return tienDichVu;
    }

    public void setTienDichVu(Integer tienDichVu) {
        this.tienDichVu = tienDichVu;
    }

    public Integer getTongTien() {
        return tongTien;
    }

    public void setTongTien(Integer tongTien) {
        this.tongTien = tongTien;
    }

    public Boolean getDaThanhToan() {
        return daThanhToan;
    }

    public void setDaThanhToan(Boolean daThanhToan) {
        this.daThanhToan = daThanhToan;
    }

    public Date getNgayThanhToan() {
        return ngayThanhToan;
    }

    public void setNgayThanhToan(Date ngayThanhToan) {
        this.ngayThanhToan = ngayThanhToan;
    }
}