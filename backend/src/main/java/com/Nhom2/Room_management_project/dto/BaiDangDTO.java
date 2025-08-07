/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

/**
 *
 * @author ASUS
 */
public class BaiDangDTO {
    
    @JsonProperty("maPt") // ánh xạ từ frontend
    private String maPhong;

    private Long idNguoiDung;

    private String tenPhong;
    private String diaChi;
    private String kichThuoc;
    private String loaiPhong;
    private boolean wcRieng;
    private String moTa;
    private String tienNghi;
    private int giaTien;
    private String tenNguoiDang;
    private String soDienThoai;
    private String email;
    private String trangThai;

    public BaiDangDTO() {
    }

    public BaiDangDTO(String diaChi, String email, int giaTien, Long idNguoiDung, String kichThuoc, String loaiPhong, String maPhong, String moTa, String soDienThoai, String tenNguoiDang, String tenPhong, String tienNghi, String trangThai, boolean wcRieng) {
        this.diaChi = diaChi;
        this.email = email;
        this.giaTien = giaTien;
        this.idNguoiDung = idNguoiDung;
        this.kichThuoc = kichThuoc;
        this.loaiPhong = loaiPhong;
        this.maPhong = maPhong;
        this.moTa = moTa;
        this.soDienThoai = soDienThoai;
        this.tenNguoiDang = tenNguoiDang;
        this.tenPhong = tenPhong;
        this.tienNghi = tienNghi;
        this.trangThai = trangThai;
        this.wcRieng = wcRieng;
    }

    public String getMaPhong() {
        return maPhong;
    }

    public void setMaPhong(String maPhong) {
        this.maPhong = maPhong;
    }

    public Long getIdNguoiDung() {
        return idNguoiDung;
    }

    public void setIdNguoiDung(Long idNguoiDung) {
        this.idNguoiDung = idNguoiDung;
    }

    public String getTenPhong() {
        return tenPhong;
    }

    public void setTenPhong(String tenPhong) {
        this.tenPhong = tenPhong;
    }

    public String getDiaChi() {
        return diaChi;
    }

    public void setDiaChi(String diaChi) {
        this.diaChi = diaChi;
    }

    public String getKichThuoc() {
        return kichThuoc;
    }

    public void setKichThuoc(String kichThuoc) {
        this.kichThuoc = kichThuoc;
    }

    public String getLoaiPhong() {
        return loaiPhong;
    }

    public void setLoaiPhong(String loaiPhong) {
        this.loaiPhong = loaiPhong;
    }

    public boolean isWcRieng() {
        return wcRieng;
    }

    public void setWcRieng(boolean wcRieng) {
        this.wcRieng = wcRieng;
    }

    public String getMoTa() {
        return moTa;
    }

    public void setMoTa(String moTa) {
        this.moTa = moTa;
    }

    public String getTienNghi() {
        return tienNghi;
    }

    public void setTienNghi(String tienNghi) {
        this.tienNghi = tienNghi;
    }

    public int getGiaTien() {
        return giaTien;
    }

    public void setGiaTien(int giaTien) {
        this.giaTien = giaTien;
    }

    public String getTenNguoiDang() {
        return tenNguoiDang;
    }

    public void setTenNguoiDang(String tenNguoiDang) {
        this.tenNguoiDang = tenNguoiDang;
    }

    public String getSoDienThoai() {
        return soDienThoai;
    }

    public void setSoDienThoai(String soDienThoai) {
        this.soDienThoai = soDienThoai;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getTrangThai() {
        return trangThai;
    }

    public void setTrangThai(String trangThai) {
        this.trangThai = trangThai;
    }
    public boolean getWcRieng() {
    return wcRieng;
}


    
}
