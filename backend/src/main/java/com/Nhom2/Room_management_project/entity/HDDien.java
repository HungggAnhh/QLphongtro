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
@Table(name = "hoa_don_dien")
public class HDDien {

    @Id
    @Column(name = "ma_hd_dien", length = 50)
    private String maHdDien;

    @Column(name = "ma_pt", length = 10)
    private String maPt;

    @Column(name = "chi_so_cu")
    private Integer chiSoCu;

    @Column(name = "chi_so_moi")
    private Integer chiSoMoi;

    @Column(name = "thang", length = 7)
    private String thang;


    @Column(name = "so_kw_tieu_thu")
    private Integer soKWTieuThu;

    @Column(name = "tong_tien")
    private Integer tongTien;

    public HDDien() {
    }

    public HDDien(Integer chiSoCu, Integer chiSoMoi, String maHdDien, String maPt, Integer soKWTieuThu, String thang, Integer tongTien) {
        this.chiSoCu = chiSoCu;
        this.chiSoMoi = chiSoMoi;
        this.maHdDien = maHdDien;
        this.maPt = maPt;
        this.soKWTieuThu = soKWTieuThu;
        this.thang = thang;
        this.tongTien = tongTien;
    }

    

    public String getMaHdDien() {
        return maHdDien;
    }

    public void setMaHdDien(String maHdDien) {
        this.maHdDien = maHdDien;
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

    public Integer getSoKWTieuThu() {
        return soKWTieuThu;
    }

    public void setSoKWTieuThu(Integer soKWTieuThu) {
        this.soKWTieuThu = soKWTieuThu;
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