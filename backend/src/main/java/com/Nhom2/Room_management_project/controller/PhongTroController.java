        /*
        * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
        * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
        */

package com.Nhom2.Room_management_project.controller;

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

import com.Nhom2.Room_management_project.dto.PhongTroChiTietDTO;
import com.Nhom2.Room_management_project.dto.PhongTroDTO;
import com.Nhom2.Room_management_project.service.PhongTroChiTietService;
import com.Nhom2.Room_management_project.service.PhongTroService;

/**
 * Controller chịu trách nhiệm định nghĩa các endpoint REST API
 * để frontend (hoặc Postman) gọi vào
 */
@RestController
@RequestMapping("/api/phong-tro")
@CrossOrigin(origins = "*") // Cho phép gọi API từ bất kỳ domain nào (frontend React/Angular)
public class PhongTroController {

    @Autowired
    private PhongTroService phongTroService;

    @Autowired
    private PhongTroChiTietService chiTietService;

    @GetMapping("/{maPt}/chi-tiet")
    public ResponseEntity<PhongTroChiTietDTO> getChiTiet(@PathVariable String maPt) {
        return ResponseEntity.ok(chiTietService.getChiTietPhong(maPt));
    }
    /**
     * GET /api/phong-tro
     * Lấy tất cả phòng trọ
     */
    @GetMapping
    public List<PhongTroDTO> getAll() {
        return phongTroService.getAll();
    }

    /**
     * GET /api/phong-tro/{maPt}
     * Lấy phòng trọ theo mã
     */
    @GetMapping("/{maPt}")
    public PhongTroDTO getById(@PathVariable String maPt) {
        return phongTroService.getById(maPt);
    }

    /**
     * POST /api/phong-tro
     * Thêm mới phòng trọ
     */
    @PostMapping
    public PhongTroDTO create(@RequestBody PhongTroDTO dto) {
        return phongTroService.create(dto);
    }

    /**
     * PUT /api/phong-tro/{maPt}
     * Cập nhật phòng trọ
     */
    @PutMapping("/{maPt}")
    public PhongTroDTO update(@PathVariable String maPt, @RequestBody PhongTroDTO dto) {
        return phongTroService.update(maPt, dto);
    }

    /**
     * DELETE /api/phong-tro/{maPt}
     * Xoá phòng trọ theo mã
     */
    @DeleteMapping("/{maPt}")
    public void delete(@PathVariable String maPt) {
        phongTroService.delete(maPt);
    }
}