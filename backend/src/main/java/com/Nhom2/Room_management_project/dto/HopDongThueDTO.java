/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.dto;
 
import java.util.Date;

/**
 *
 * @author ASUS
 */
public class HopDongThueDTO {

    private String maHdt;
    private String maKt;
    private Date ngayLap;
    private Boolean trangThai;
    private Integer tienCoc;
    private Boolean daTraCoc;

    public HopDongThueDTO() {
    }

    public HopDongThueDTO(String maHdt, String maKt, Date ngayLap, Boolean trangThai, Integer tienCoc, Boolean daTraCoc) {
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