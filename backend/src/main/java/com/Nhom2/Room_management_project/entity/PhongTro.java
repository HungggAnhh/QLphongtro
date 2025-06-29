/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

/**
 *
 * @author ASUS
 */
@Entity
@Table(name = "PhongTro")
public class PhongTro {

    @Id
    private String MaPT;

    @ManyToOne
    @JoinColumn(name = "MaKhu")
    private Khu khu;

    private String TenPhong;
    private Integer SLToiDa;
    private Boolean TrangThai;
    private Boolean TrangThaiThue;
    private Integer SoLuongHienTai;

    public PhongTro() {
        this.MaPT = MaPT;
        this.SLToiDa = SLToiDa;
        this.TenPhong = TenPhong;
        this.TrangThai = TrangThai;
        this.TrangThaiThue = TrangThaiThue;
        this.khu = khu;
        this.SoLuongHienTai = SoLuongHienTai;
    }

    public String getMaPT() {
        return MaPT;
    }

    public Khu getKhu() {
        return khu;
    }

    public String getTenPhong() {
        return TenPhong;
    }

    public Integer getSLToiDa() {
        return SLToiDa;
    }

    public Boolean isTrangThai() {
        return TrangThai;
    }

    public Boolean isTrangThaiThue() {
        return TrangThaiThue;
    }

    public Integer getSoLuongHienTai() {
        return SoLuongHienTai;
    }

    public void setMaPT(String MaPT) {
        this.MaPT = MaPT;
    }

    public void setKhu(Khu khu) {
        this.khu = khu;
    }

    public void setTenPhong(String TenPhong) {
        this.TenPhong = TenPhong;
    }

    public void setSLToiDa(Integer SLToiDa) {
        this.SLToiDa = SLToiDa;
    }

    public void setTrangThai(Boolean TrangThai) {
        this.TrangThai = TrangThai;
    }

    public void setTrangThaiThue(Boolean TrangThaiThue) {
        this.TrangThaiThue = TrangThaiThue;
    }

    public void setSoLuongHienTai(Integer SoLuongHienTai) {
        this.SoLuongHienTai = SoLuongHienTai;
    }




    
}
