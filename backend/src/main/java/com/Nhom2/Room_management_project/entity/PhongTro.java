/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

/**
 *
 * @author ASUS
 */
@Entity
@Table(name = "PhongTro")
public class PhongTro {
    @Id
    private String maPT;
    private String maKhu;
    private String tenPhong;
    private int slToiDa;
    private boolean trangThai;
    private boolean trangThaiThue;
    private int soLuongHienTai;

    

    public PhongTro(String maPT, String maKhu, String tenPhong, int slToiDa, boolean trangThai, boolean trangThaiThue,
            int soLuongHienTai) {
        this.maPT = maPT;
        this.maKhu = maKhu;
        this.tenPhong = tenPhong;
        this.slToiDa = slToiDa;
        this.trangThai = trangThai;
        this.trangThaiThue = trangThaiThue;
        this.soLuongHienTai = soLuongHienTai;
    }

    
    public String getMaPT() {
        return maPT;
    }
    public void setMaPT(String maPT) {
        this.maPT = maPT;
    }
    public String getMaKhu() {
        return maKhu;
    }
    public void setMaKhu(String maKhu) {
        this.maKhu = maKhu;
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
