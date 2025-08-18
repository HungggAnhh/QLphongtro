/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.dto;

/**
 *
 * @author ASUS
 */
public class HDNuocDTO {

    private String maHdNuoc;
    private String maPt;
    private Integer chiSoCu;
    private Integer chiSoMoi;
    private Integer soM3TieuThu;
    private Integer tongTien;
    private String thang;


    public HDNuocDTO() {
    }

    public HDNuocDTO(Integer chiSoCu, Integer chiSoMoi, String maHdNuoc, String maPt, Integer soM3TieuThu, String thang, Integer tongTien) {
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