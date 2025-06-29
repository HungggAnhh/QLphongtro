/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.entity;

import jakarta.persistence.Column;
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
    @Column(name = "MaPT")
    private String maPT;

    @ManyToOne
    @JoinColumn(name = "MaKhu")
    private Khu khu;

    @Column(name = "TenPhong")
    private String tenPhong;

    @Column(name = "SLToiDa")
    private int slToiDa;

    @Column(name = "TrangThai")
    private boolean trangThai;

    @Column(name = "TrangThaiThue")
    private boolean trangThaiThue;

    @Column(name = "SoLuongHienTai")
    private int soLuongHienTai;

    public PhongTro() {}

    public String getMaPT() {
        return maPT;
    }

    public void setMaPT(String maPT) {
        this.maPT = maPT;
    }

    public Khu getKhu() {
        return khu;
    }

    public void setKhu(Khu khu) {
        this.khu = khu;
    }

    public String getTenPhong() {
        return tenPhong;
    }

    public void setTenPhong(String tenPhong) {
        this.tenPhong = tenPhong;
    }

    public int getSlToiDa() {
        return slToiDa;
    }

    public void setSlToiDa(int slToiDa) {
        this.slToiDa = slToiDa;
    }

    public boolean isTrangThai() {
        return trangThai;
    }

    public void setTrangThai(boolean trangThai) {
        this.trangThai = trangThai;
    }

    public boolean isTrangThaiThue() {
        return trangThaiThue;
    }

    public void setTrangThaiThue(boolean trangThaiThue) {
        this.trangThaiThue = trangThaiThue;
    }

    public int getSoLuongHienTai() {
        return soLuongHienTai;
    }

    public void setSoLuongHienTai(int soLuongHienTai) {
        this.soLuongHienTai = soLuongHienTai;
    }
}
