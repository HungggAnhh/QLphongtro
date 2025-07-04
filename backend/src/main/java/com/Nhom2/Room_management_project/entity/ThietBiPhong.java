/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.entity;

/**
 *
 * @author ASUS
 */

import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.Temporal;
import jakarta.persistence.TemporalType;

@Entity
@Table(name = "thiet_bi_phong")
public class ThietBiPhong {

    @EmbeddedId
    private ThietBiPhongKey id;

    @Column(name = "ngay_cap")
    @Temporal(TemporalType.TIMESTAMP)
    private Date ngayCap;

    @Column(name = "so_luong")
    private Integer soLuong;

    @Column(name = "tinh_trang")
    private Boolean tinhTrang;

    public ThietBiPhong() {
    }

    public ThietBiPhong(ThietBiPhongKey id, Date ngayCap, Integer soLuong, Boolean tinhTrang) {
        this.id = id;
        this.ngayCap = ngayCap;
        this.soLuong = soLuong;
        this.tinhTrang = tinhTrang;
    }

    public ThietBiPhongKey getId() {
        return id;
    }

    public void setId(ThietBiPhongKey id) {
        this.id = id;
    }

    public Date getNgayCap() {
        return ngayCap;
    }

    public void setNgayCap(Date ngayCap) {
        this.ngayCap = ngayCap;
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
}