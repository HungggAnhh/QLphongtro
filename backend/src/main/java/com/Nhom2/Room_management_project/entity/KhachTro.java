/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.entity;

import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Temporal;
import jakarta.persistence.TemporalType;

/**
 *
 * @author ASUS
 */
@Entity
@Table(name = "khach_tro")
public class KhachTro {

    @Id
    @Column(name = "ma_kt", length = 10)
    private String maKt;

    @Column(name = "ma_pt", length = 10)
    private String maPt;

    @Column(name = "ho_ten", length = 50)
    private String hoTen;

    @Column(name = "ngay_sinh")
    @Temporal(TemporalType.TIMESTAMP)
    private Date ngaySinh;

    @Column(name = "cccd", length = 12)
    private String cccd;

    @Column(name = "gioi_tinh", length = 5)
    private String gioiTinh;

    @Column(name = "que_quan", length = 50)
    private String queQuan;

    @Column(name = "sdt", length = 10)
    private String sdt;

    public KhachTro() {
    }

    public KhachTro(String maKt, String maPt, String hoTen, Date ngaySinh, String cccd, String gioiTinh, String queQuan, String sdt) {
        this.maKt = maKt;
        this.maPt = maPt;
        this.hoTen = hoTen;
        this.ngaySinh = ngaySinh;
        this.cccd = cccd;
        this.gioiTinh = gioiTinh;
        this.queQuan = queQuan;
        this.sdt = sdt;
    }

    public String getMaKt() {
        return maKt;
    }

    public void setMaKt(String maKt) {
        this.maKt = maKt;
    }

    public String getMaPt() {
        return maPt;
    }

    public void setMaPt(String maPt) {
        this.maPt = maPt;
    }

    public String getHoTen() {
        return hoTen;
    }

    public void setHoTen(String hoTen) {
        this.hoTen = hoTen;
    }

    public Date getNgaySinh() {
        return ngaySinh;
    }

    public void setNgaySinh(Date ngaySinh) {
        this.ngaySinh = ngaySinh;
    }

    public String getCccd() {
        return cccd;
    }

    public void setCccd(String cccd) {
        this.cccd = cccd;
    }

    public String getGioiTinh() {
        return gioiTinh;
    }

    public void setGioiTinh(String gioiTinh) {
        this.gioiTinh = gioiTinh;
    }

    public String getQueQuan() {
        return queQuan;
    }

    public void setQueQuan(String queQuan) {
        this.queQuan = queQuan;
    }

    public String getSdt() {
        return sdt;
    }

    public void setSdt(String sdt) {
        this.sdt = sdt;
    }
}