package com.Nhom2.Room_management_project.service;


import com.Nhom2.Room_management_project.dto.AuthResponse;
import com.Nhom2.Room_management_project.dto.ForgotPasswordRequest;
import com.Nhom2.Room_management_project.dto.LoginRequest;
import com.Nhom2.Room_management_project.dto.NguoiDungDTO;
import com.Nhom2.Room_management_project.dto.RegisterRequest;
import com.Nhom2.Room_management_project.dto.ResetPasswordRequest;
import com.Nhom2.Room_management_project.entity.NguoiDung;

public interface NguoiDungService {

    // Đăng ký
    NguoiDungDTO dangKy(RegisterRequest req);

    // Đăng nhập (JWT)
    AuthResponse dangNhap(LoginRequest req);

    // Quên mật khẩu → sinh OTP & lưu DB
    String quenMatKhau(ForgotPasswordRequest req);

    // Đặt lại mật khẩu bằng OTP
    String datLaiMatKhau(ResetPasswordRequest req);

    // Lấy thông tin người dùng hiện tại từ JWT
    NguoiDungDTO me(String bearerToken);

    // (Tùy chọn) Lấy entity khi cần
    NguoiDung findByEmail(String email);
}