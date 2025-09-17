package com.Nhom2.Room_management_project.dto;

public class LoginRequest {
    // Cho phép đăng nhập bằng tên đăng nhập hoặc email
    private String identifier;
    private String matKhau;

    public LoginRequest() {}

    public LoginRequest(String identifier, String matKhau) {
        this.identifier = identifier;
        this.matKhau = matKhau;
    }

    public String getIdentifier() { return identifier; }
    public void setIdentifier(String identifier) { this.identifier = identifier; }

    public String getMatKhau() { return matKhau; }
    public void setMatKhau(String matKhau) { this.matKhau = matKhau; }
}