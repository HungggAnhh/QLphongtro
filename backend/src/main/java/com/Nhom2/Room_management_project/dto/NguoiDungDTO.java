package com.Nhom2.Room_management_project.dto;


import java.time.LocalDateTime;

public class NguoiDungDTO {
    private Integer id;
    private String tenDangNhap;
    private String email;
    private String vaiTro;
    private LocalDateTime ngayTao;

    // Constructor rỗng
    public NguoiDungDTO() {}

    // Constructor đầy đủ
    public NguoiDungDTO(Integer id, String tenDangNhap, String email, String vaiTro, LocalDateTime ngayTao) {
        this.id = id;
        this.tenDangNhap = tenDangNhap;
        this.email = email;
        this.vaiTro = vaiTro;
        this.ngayTao = ngayTao;
    }

    // Getters và Setters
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

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getVaiTro() {
        return vaiTro;
    }

    public void setVaiTro(String vaiTro) {
        this.vaiTro = vaiTro;
    }

    public LocalDateTime getNgayTao() {
        return ngayTao;
    }

    public void setNgayTao(LocalDateTime ngayTao) {
        this.ngayTao = ngayTao;
    }
}