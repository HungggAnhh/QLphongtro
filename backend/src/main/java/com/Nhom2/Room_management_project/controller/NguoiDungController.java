package com.Nhom2.Room_management_project.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.Nhom2.Room_management_project.dto.AuthResponse;
import com.Nhom2.Room_management_project.dto.ForgotPasswordRequest;
import com.Nhom2.Room_management_project.dto.LoginRequest;
import com.Nhom2.Room_management_project.dto.NguoiDungDTO;
import com.Nhom2.Room_management_project.dto.RegisterRequest;
import com.Nhom2.Room_management_project.dto.ResetPasswordRequest;
import com.Nhom2.Room_management_project.service.NguoiDungService;

@RestController
@RequestMapping("/api/nguoi-dung")
@CrossOrigin(origins = "*")
public class NguoiDungController {

    private final NguoiDungService nguoiDungService;

    public NguoiDungController(NguoiDungService nguoiDungService) {
        this.nguoiDungService = nguoiDungService;
    }

    // Đăng ký tài khoản
    @PostMapping("/dang-ky")
    public ResponseEntity<NguoiDungDTO> dangKy(@RequestBody RegisterRequest req) {
        return ResponseEntity.ok(nguoiDungService.dangKy(req));
    }

    // Đăng nhập → trả JWT + thông tin cơ bản
    @PostMapping("/dang-nhap")
    public ResponseEntity<AuthResponse> dangNhap(@RequestBody LoginRequest req) {
        return ResponseEntity.ok(nguoiDungService.dangNhap(req));
    }

    // Quên mật khẩu → sinh OTP và LƯU TRONG DB
    @PostMapping("/quen-mat-khau")
    public ResponseEntity<String> quenMatKhau(@RequestBody ForgotPasswordRequest req) {
        return ResponseEntity.ok(nguoiDungService.quenMatKhau(req));
    }

    // Đặt lại mật khẩu bằng OTP
    @PostMapping("/dat-lai-mat-khau")
    public ResponseEntity<String> datLaiMatKhau(@RequestBody ResetPasswordRequest req) {
        return ResponseEntity.ok(nguoiDungService.datLaiMatKhau(req));
    }

    // Lấy thông tin người dùng hiện tại (đòi JWT)
    @GetMapping("/me")
    public ResponseEntity<NguoiDungDTO> me(@RequestHeader(name = "Authorization") String bearerToken) {
        return ResponseEntity.ok(nguoiDungService.me(bearerToken));
    }
}