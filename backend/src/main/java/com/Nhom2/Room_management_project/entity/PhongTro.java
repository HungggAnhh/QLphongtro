/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

/**
 *
 * @author ASUS
 */
@Entity
@Table(name = "phong_tro")
public class PhongTro {

    @Id
    @Column(name = "ma_pt", length = 10)
    private String maPt;

    @Column(name = "ma_khu", length = 10)
    private String maKhu;

    @Column(name = "ten_phong", length = 20)
    private String tenPhong;

    @Column(name = "sl_toi_da")
    private Integer slToiDa;

    @Column(name = "trang_thai")
    private Boolean trangThai;

    @Column(name = "trang_thai_thue")
    private Boolean trangThaiThue;

    @Column(name = "so_luong_hien_tai")
    private Integer soLuongHienTai;

    public PhongTro() {
    }

    public PhongTro(String maPt, String maKhu, String tenPhong, Integer slToiDa,
                    Boolean trangThai, Boolean trangThaiThue, Integer soLuongHienTai) {
        this.maPt = maPt;
        this.maKhu = maKhu;
        this.tenPhong = tenPhong;
        this.slToiDa = slToiDa;
        this.trangThai = trangThai;
        this.trangThaiThue = trangThaiThue;
        this.soLuongHienTai = soLuongHienTai;
    }

    public String getMaPt() {
        return maPt;
    }

    public void setMaPt(String maPt) {
        this.maPt = maPt;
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

    public Integer getSlToiDa() {
        return slToiDa;
    }

    public void setSlToiDa(Integer slToiDa) {
        this.slToiDa = slToiDa;
    }

    public Boolean getTrangThai() {
        return trangThai;
    }

    public void setTrangThai(Boolean trangThai) {
        this.trangThai = trangThai;
    }

    public Boolean getTrangThaiThue() {
        return trangThaiThue;
    }

    public void setTrangThaiThue(Boolean trangThaiThue) {
        this.trangThaiThue = trangThaiThue;
    }

    public Integer getSoLuongHienTai() {
        return soLuongHienTai;
    }

    public void setSoLuongHienTai(Integer soLuongHienTai) {
        this.soLuongHienTai = soLuongHienTai;
    }
}