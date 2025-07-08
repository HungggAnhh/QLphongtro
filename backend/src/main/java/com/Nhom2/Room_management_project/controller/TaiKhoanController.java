/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.controller;

/**
 *
 * @author ASUS
 */

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.Nhom2.Room_management_project.dto.TaiKhoanDTO;
import com.Nhom2.Room_management_project.service.TaiKhoanService;

@RestController
@RequestMapping("/api/tai-khoan")
@CrossOrigin(origins = "*") // Cho phép gọi API từ frontend
public class TaiKhoanController {

    @Autowired
    private TaiKhoanService taiKhoanService;

    // Lấy danh sách tất cả tài khoản
    @GetMapping
    public ResponseEntity<List<TaiKhoanDTO>> getAll() {
        return ResponseEntity.ok(taiKhoanService.getAll());
    }

    // Tạo mới tài khoản
    @PostMapping
    public ResponseEntity<TaiKhoanDTO> create(@RequestBody TaiKhoanDTO dto) {
        TaiKhoanDTO created = taiKhoanService.create(dto);
        return ResponseEntity.ok(created);
    }

    // Cập nhật mật khẩu theo tên đăng nhập
    @PutMapping("/{tenDangNhap}")
    public ResponseEntity<TaiKhoanDTO> update(@PathVariable String tenDangNhap, @RequestBody TaiKhoanDTO dto) {
        TaiKhoanDTO updated = taiKhoanService.update(tenDangNhap, dto);
        return ResponseEntity.ok(updated);
    }

    // Xóa tài khoản theo tên đăng nhập
    @DeleteMapping("/{tenDangNhap}")
    public ResponseEntity<Void> delete(@PathVariable String tenDangNhap) {
        taiKhoanService.delete(tenDangNhap);
        return ResponseEntity.noContent().build();
    }
}