/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

/**
 *
 * @author ASUS
 */

@Entity
@Table(name = "dich_vu")
public class DichVu {
    @Id
    @Column(name = "ma_dv", length = 10)
    private String maDv;

    @Column(name = "ten_dv", length = 50)
    private String tenDv;

    @Column(name = "don_gia")
    private Integer donGia;

    @Column(name = "don_vi_tinh", length = 20)
    private String donViTinh;

    public DichVu() {

    }

    public DichVu(String maDv, String tenDv, Integer donGia, String donViTinh) {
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
