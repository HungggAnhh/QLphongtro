/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.dto;

/**
 *
 * @author ASUS
 */
public class HDDienDTO {

    private String maHdDien;
    private String maPt;
    private Integer chiSoCu;
    private Integer chiSoMoi;
    private Integer soKWTieuThu;
    private Integer tongTien;
    private String thang;


    public HDDienDTO() {
    }

    public HDDienDTO(Integer chiSoCu, Integer chiSoMoi, String maHdDien, String maPt, Integer soKWTieuThu, String thang, Integer tongTien) {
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