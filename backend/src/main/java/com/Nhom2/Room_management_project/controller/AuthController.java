
/*
 package com.Nhom2.Room_management_project.controller;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.EmptyResultDataAccessException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.Nhom2.Room_management_project.dto.LoginRequest;
import com.Nhom2.Room_management_project.dto.LoginResponse;
import com.Nhom2.Room_management_project.security.JwtUtil;



@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired private JdbcTemplate jdbcTemplate;
    @Autowired private JwtUtil jwtUtil;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
    String sql = "SELECT * FROM NguoiDung WHERE TenDangNhap = ? AND MatKhau = ?";
    try {
        Map<String, Object> user = jdbcTemplate.queryForMap(sql,
                request.getTenDangNhap(), request.getMatKhau());

        String token = jwtUtil.generateToken(request.getTenDangNhap());
        return ResponseEntity.ok(new LoginResponse(token));
    } catch (EmptyResultDataAccessException e) {
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Tên đăng nhập hoặc mật khẩu sai");
     } catch (Exception e) {
            e.printStackTrace(); // In lỗi ra console
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Lỗi hệ thống: " + e.getMessage());
        }
    }

}
// Note: The LoginRequest and LoginResponse classes should be defined in the dto package.


 */
