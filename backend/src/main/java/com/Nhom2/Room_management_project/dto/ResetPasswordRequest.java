package com.Nhom2.Room_management_project.dto;


public class ResetPasswordRequest {
    private String email;
    private String otp;
    private String matKhauMoi;

    public ResetPasswordRequest() {}

    public ResetPasswordRequest(String email, String otp, String matKhauMoi) {
        this.email = email;
        this.otp = otp;
        this.matKhauMoi = matKhauMoi;
    }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getOtp() { return otp; }
    public void setOtp(String otp) { this.otp = otp; }

    public String getMatKhauMoi() { return matKhauMoi; }
    public void setMatKhauMoi(String matKhauMoi) { this.matKhauMoi = matKhauMoi; }
}