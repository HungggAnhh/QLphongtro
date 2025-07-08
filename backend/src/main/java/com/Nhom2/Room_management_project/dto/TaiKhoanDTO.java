/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.dto;

/**
 *
 * @author ASUS
 */
public class TaiKhoanDTO {
    private Integer id; // thay vì maNguoiDung
    private String tenDangNhap;
    private String matKhau;
    private String vaiTro;

    public TaiKhoanDTO() {}

    public TaiKhoanDTO(Integer id, String matKhau, String tenDangNhap, String vaiTro) {
        this.id = id;
        this.matKhau = matKhau;
        this.tenDangNhap = tenDangNhap;
        this.vaiTro = vaiTro;
    }

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getTenDangNhap() {
        return tenDangNhap;
    }

    public void setTenDangNhap(String tenDangNhap) {
        this.tenDangNhap = tenDangNhap;
    }

    public String getMatKhau() {
        return matKhau;
    }

    public void setMatKhau(String matKhau) {
        this.matKhau = matKhau;
    }

    public String getVaiTro() {
        return vaiTro;
    }

    public void setVaiTro(String vaiTro) {
        this.vaiTro = vaiTro;
    }

}
