/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.controller;


import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.Nhom2.Room_management_project.dto.ThongTinThanhToanDTO;
import com.Nhom2.Room_management_project.service.ThongTinThanhToanService;


@RestController
@RequestMapping("/api/thanh-toan")
@CrossOrigin(origins = "*")
public class ThongTinThanhToanController {

    @Autowired
    private ThongTinThanhToanService service;

 
    @GetMapping
    public List<ThongTinThanhToanDTO> getAll() {
        return service.getAll();
    }

    
    @GetMapping("/{maTt}")
    public ThongTinThanhToanDTO getById(@PathVariable String maTt) {
        return service.getById(maTt);
    }

    @PostMapping
    public ThongTinThanhToanDTO create(@RequestBody ThongTinThanhToanDTO dto) {
        return service.create(dto);
    }

    @PutMapping("/{maTt}")
    public ThongTinThanhToanDTO update(@PathVariable String maTt, @RequestBody ThongTinThanhToanDTO dto) {
        return service.update(maTt, dto);
    }

    @DeleteMapping("/{maTt}")
    public void delete(@PathVariable String maTt) {
        service.delete(maTt);
    }
}