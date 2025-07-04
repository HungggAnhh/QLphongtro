/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.dto;
import java.util.Date;
/**
import java.util.Date;

/**
 * DTO cho bảng thiet_bi_phong – chỉ chứa dữ liệu cần thiết cho client
 */
public class ThietBiPhongDTO {

    private String maTb;
    private String maPt;
    private Date ngayCap;
    private Integer soLuong;
    private Boolean tinhTrang;

    public ThietBiPhongDTO() {
    }

    public ThietBiPhongDTO(String maTb, String maPt, Date ngayCap, Integer soLuong, Boolean tinhTrang) {
        this.maTb = maTb;
        this.maPt = maPt;
        this.ngayCap = ngayCap;
        this.soLuong = soLuong;
        this.tinhTrang = tinhTrang;
    }

    public String getMaTb() {
        return maTb;
    }

    public void setMaTb(String maTb) {
        this.maTb = maTb;
    }

    public String getMaPt() {
        return maPt;
    }

    public void setMaPt(String maPt) {
        this.maPt = maPt;
    }

    public Date getNgayCap() {
        return ngayCap;
    }

    public void setNgayCap(Date ngayCap) {
        this.ngayCap = ngayCap;
    }

    public Integer getSoLuong() {
        return soLuong;
    }

    public void setSoLuong(Integer soLuong) {
        this.soLuong = soLuong;
    }

    public Boolean getTinhTrang() {
        return tinhTrang;
    }

    public void setTinhTrang(Boolean tinhTrang) {
        this.tinhTrang = tinhTrang;
    }
}