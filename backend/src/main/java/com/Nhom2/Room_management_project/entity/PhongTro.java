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
@Table(name = "phong_tro")
public class PhongTro {

    @Id
    @Column(name = "ma_pt")
    private String maPT;

    @ManyToOne
    @JoinColumn(name = "ma_khu")
    private Khu khu;

    @Column(name = "ten_phong")
    private String tenPhong;

    @Column(name = "sl_toi_da")
    private int slToiDa;

    @Column(name = "trang_thai")
    private boolean trangThai;

    @Column(name = "trang_thai_thue")
    private boolean trangThaiThue;

    @Column(name = "so_luong_hien_tai")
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
