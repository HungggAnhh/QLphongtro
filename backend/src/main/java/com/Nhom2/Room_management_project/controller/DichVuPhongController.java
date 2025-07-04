package com.Nhom2.Room_management_project.controller;

import com.Nhom2.Room_management_project.dto.DichVuPhongDTO;
import com.Nhom2.Room_management_project.service.DichVuPhongService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.Date;
import java.util.List;

/**
 * REST Controller cho bảng dich_vu_phong – thao tác với client
 */
@RestController
@RequestMapping("/api/dich-vu-phong")
// @CrossOrigin(origins = "*")
public class DichVuPhongController {

    @Autowired
    private DichVuPhongService dichVuPhongService;

    /**
     * Lấy toàn bộ bản ghi dịch vụ phòng
     */
    @GetMapping
    public List<DichVuPhongDTO> getAll() {
        return dichVuPhongService.getAll();
    }

    /**
     * Lấy dịch vụ phòng theo mã dịch vụ, mã phòng, thời gian tạo
     */
    @GetMapping("/{maDv}/{maPt}")
    public DichVuPhongDTO getById(
            @PathVariable String maDv,
            @PathVariable String maPt,
            @RequestParam("thoiGianTao") Date thoiGianTao) {
        return dichVuPhongService.getById(maDv, maPt, thoiGianTao);
    }

    /**
     * Tạo mới bản ghi dịch vụ phòng
     */
    @PostMapping
    public DichVuPhongDTO create(@RequestBody DichVuPhongDTO dto) {
        return dichVuPhongService.create(dto);
    }

    /**
     * Cập nhật dịch vụ phòng
     */
    @PutMapping("/{maDv}/{maPt}")
    public DichVuPhongDTO update(
            @PathVariable String maDv,
            @PathVariable String maPt,
            @RequestParam("thoiGianTao") Date thoiGianTao,
            @RequestBody DichVuPhongDTO dto) {
        return dichVuPhongService.update(maDv, maPt, thoiGianTao, dto);
    }

    /**
     * Xoá bản ghi dịch vụ phòng
     */
    @DeleteMapping("/{maDv}/{maPt}")
    public void delete(
            @PathVariable String maDv,
            @PathVariable String maPt,
            @RequestParam("thoiGianTao") Date thoiGianTao) {
        dichVuPhongService.delete(maDv, maPt, thoiGianTao);
    }
}