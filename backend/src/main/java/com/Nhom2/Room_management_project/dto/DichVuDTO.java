/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.dto;

/**
 *
 * @author ASUS
 */
public class DichVuDTO {

    private String maDv;
    private String tenDv;
    private Integer donGia;
    private String donViTinh;

    public DichVuDTO() {
    }

    public DichVuDTO(String maDv, String tenDv, Integer donGia, String donViTinh) {
        this.maDv = maDv;
        this.tenDv = tenDv;
        this.donGia = donGia;
        this.donViTinh = donViTinh;
    }

    public String getMaDv() {
        return maDv;
    }

    public void setMaDv(String maDv) {
        this.maDv = maDv;
    }

    public String getTenDv() {
        return tenDv;
    }

    public void setTenDv(String tenDv) {
        this.tenDv = tenDv;
    }

    public Integer getDonGia() {
        return donGia;
    }

    public void setDonGia(Integer donGia) {
        this.donGia = donGia;
    }

    public String getDonViTinh() {
        return donViTinh;
    }

    public void setDonViTinh(String donViTinh) {
        this.donViTinh = donViTinh;
    }
    
    
}
