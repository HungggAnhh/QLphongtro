package com.Nhom2.Room_management_project.dto;

public class AuthResponse {
    private String token;
    private NguoiDungDTO nguoiDung;

    public AuthResponse() {}

    public AuthResponse(String token, NguoiDungDTO nguoiDung) {
        this.token = token;
        this.nguoiDung = nguoiDung;
    }

    public String getToken() { return token; }
    public void setToken(String token) { this.token = token; }

    public NguoiDungDTO getNguoiDung() { return nguoiDung; }
    public void setNguoiDung(NguoiDungDTO nguoiDung) { this.nguoiDung = nguoiDung; }
}