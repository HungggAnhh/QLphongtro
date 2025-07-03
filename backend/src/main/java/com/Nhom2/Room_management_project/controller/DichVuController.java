package com.Nhom2.Room_management_project.controller;

import com.Nhom2.Room_management_project.dto.DichVuDTO;
import com.Nhom2.Room_management_project.service.DichVuService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/dich-vu")
// @CrossOrigin(origins = "*")
public class DichVuController {

    @Autowired
    private DichVuService dichVuService;

    @GetMapping
    public List<DichVuDTO> getAll() {
        return dichVuService.getAll();
    }

    @GetMapping("/{maDv}")
    public DichVuDTO getById(@PathVariable String maDv) {
        return dichVuService.getById(maDv);
    }

    @PostMapping
    public DichVuDTO create(@RequestBody DichVuDTO dto) {
        return dichVuService.create(dto);
    }

    @PutMapping("/{maDv}")
    public DichVuDTO update(@PathVariable String maDv, @RequestBody DichVuDTO dto) {
        return dichVuService.update(maDv, dto);
    }

    @DeleteMapping("/{maDv}")
    public void delete(@PathVariable String maDv) {
        dichVuService.delete(maDv);
    }
}