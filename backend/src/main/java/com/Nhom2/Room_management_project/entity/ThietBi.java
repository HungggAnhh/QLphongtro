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

/**
 *
 * @author ASUS
 */
@Entity
@Table(name = "thiet_bi")
public class ThietBi {

    @Id
    @Column(name = "ma_tb" , length = 10)
    private String maTb;

    @Column(name = "ten_tb", length = 20)
    private String tenTb;

    @Column(name = "so_luong")
    private Integer soLuong;

    @Column(name = "tinh_trang")
    private Boolean tinhTrang;

    @Column(name = "ngay_mua")
    private Date ngayMua;

    @Column(name = "gia")
    private Integer gia;

    public ThietBi() {
        
    }

    public ThietBi(String maTb, String tenTb, Integer soLuong, Boolean tinhTrang, Date ngayMua, Integer gia) {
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
