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

@Entity
@Table(name = "hop_dong_thue")
public class HopDongThue {

    @Id
    @Column(name = "ma_hdt", length = 10)
    private String maHdt;

    @Column(name = "ma_kt", length = 10)
    private String maKt;

    @Column(name = "ngay_lap")
    @Temporal(TemporalType.TIMESTAMP)
    private Date ngayLap;

    @Column(name = "trang_thai")
    private Boolean trangThai;

    @Column(name = "tien_coc")
    private Integer tienCoc;

    @Column(name = "da_tra_coc")
    private Boolean daTraCoc;

    public HopDongThue() {
    }

    public HopDongThue(String maHdt, String maKt, Date ngayLap, Boolean trangThai, Integer tienCoc, Boolean daTraCoc) {
        this.maHdt = maHdt;
        this.maKt = maKt;
        this.ngayLap = ngayLap;
        this.trangThai = trangThai;
        this.tienCoc = tienCoc;
        this.daTraCoc = daTraCoc;
    }

    public String getMaHdt() {
        return maHdt;
    }

    public void setMaHdt(String maHdt) {
        this.maHdt = maHdt;
    }

    public String getMaKt() {
        return maKt;
    }

    public void setMaKt(String maKt) {
        this.maKt = maKt;
    }

    public Date getNgayLap() {
        return ngayLap;
    }

    public void setNgayLap(Date ngayLap) {
        this.ngayLap = ngayLap;
    }

    public Boolean getTrangThai() {
        return trangThai;
    }

    public void setTrangThai(Boolean trangThai) {
        this.trangThai = trangThai;
    }

    public Integer getTienCoc() {
        return tienCoc;
    }

    public void setTienCoc(Integer tienCoc) {
        this.tienCoc = tienCoc;
    }

    public Boolean getDaTraCoc() {
        return daTraCoc;
    }

    public void setDaTraCoc(Boolean daTraCoc) {
        this.daTraCoc = daTraCoc;
    }
}