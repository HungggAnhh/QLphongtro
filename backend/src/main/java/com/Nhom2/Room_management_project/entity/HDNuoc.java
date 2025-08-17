/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "hoa_don_nuoc")
public class HDNuoc {

    @Id
    @Column(name = "ma_hd_nuoc", length = 50)
    private String maHdNuoc;

    @Column(name = "ma_pt", length = 10)
    private String maPt;

    @Column(name = "chi_so_cu")
    private Integer chiSoCu;

    @Column(name = "chi_so_moi")
    private Integer chiSoMoi;

    @Column(name = "thang", length = 7)
    private String thang;


    @Column(name = "so_m3_tieu_thu")
    private Integer soM3TieuThu;

    @Column(name = "tong_tien")
    private Integer tongTien;

    public HDNuoc() {
    }

    public HDNuoc(Integer chiSoCu, Integer chiSoMoi, String maHdNuoc, String maPt, Integer soM3TieuThu, String thang, Integer tongTien) {
        this.chiSoCu = chiSoCu;
        this.chiSoMoi = chiSoMoi;
        this.maHdNuoc = maHdNuoc;
        this.maPt = maPt;
        this.soM3TieuThu = soM3TieuThu;
        this.thang = thang;
        this.tongTien = tongTien;
    }

    
    public String getMaHdNuoc() {
        return maHdNuoc;
    }

    public void setMaHdNuoc(String maHdNuoc) {
        this.maHdNuoc = maHdNuoc;
    }

    public String getMaPt() {
        return maPt;
    }

    public void setMaPt(String maPt) {
        this.maPt = maPt;
    }

    public Integer getChiSoCu() {
        return chiSoCu;
    }

    public void setChiSoCu(Integer chiSoCu) {
        this.chiSoCu = chiSoCu;
    }

    public Integer getChiSoMoi() {
        return chiSoMoi;
    }

    public void setChiSoMoi(Integer chiSoMoi) {
        this.chiSoMoi = chiSoMoi;
    }

    public Integer getSoM3TieuThu() {
        return soM3TieuThu;
    }

    public void setSoM3TieuThu(Integer soM3TieuThu) {
        this.soM3TieuThu = soM3TieuThu;
    }

    public Integer getTongTien() {
        return tongTien;
    }

    public void setTongTien(Integer tongTien) {
        this.tongTien = tongTien;
    }

    public String getThang() {
        return thang;
    }

    public void setThang(String thang) {
        this.thang = thang;
    }

}