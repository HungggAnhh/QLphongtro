/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.dto;

import java.util.Date;

import com.Nhom2.Room_management_project.entity.ThietBi;

import jakarta.persistence.Column;

/**
 *
 * @author ASUS
 */
public class ThietBiDTO {

     private String maTb;
    private String tenTb;
    private Integer soLuong;
    private Boolean tinhTrang;
    private Date ngayMua;
    private Integer gia;

    public ThietBiDTO() {

    }

    public ThietBiDTO(String maTb, String tenTb, Integer soLuong, Boolean tinhTrang, Date ngayMua, Integer gia) {
        this.maTb = maTb;
        this.tenTb = tenTb;
        this.soLuong = soLuong;
        this.tinhTrang = tinhTrang;
        this.ngayMua = ngayMua;
        this.gia = gia;
    }

    public String getMaTb() {
        return maTb;
    }

    public void setMaTb(String maTb) {
        this.maTb = maTb;
    }

    public String getTenTb() {
        return tenTb;
    }

    public void setTenTb(String tenTb) {
        this.tenTb = tenTb;
    }

    public Integer getSoLuong() {
        return soLuong;
    }

    public void setSoLuong(Integer soLuong) {
        this.soLuong = soLuong;
    }

    public Boolean getTinhTrang() {
        return tinhTrang;
    }

    public void setTinhTrang(Boolean tinhTrang) {
        this.tinhTrang = tinhTrang;
    }

    public Date getNgayMua() {
        return ngayMua;
    }

    public void setNgayMua(Date ngayMua) {
        this.ngayMua = ngayMua;
    }

    public Integer getGia() {
        return gia;
    }

    public void setGia(Integer gia) {
        this.gia = gia;
    }

    
}
