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

import com.Nhom2.Room_management_project.dto.HopDongThueDTO;
import com.Nhom2.Room_management_project.service.HopDongThueService;

@RestController
@RequestMapping("/api/hop-dong-thue")
@CrossOrigin(origins = "*")
public class HopDongThueController {

    @Autowired
    private HopDongThueService hopDongThueService;

    
    @GetMapping
    public List<HopDongThueDTO> getAll() {
        return hopDongThueService.getAll();
    }

    
    @GetMapping("/{maHdt}")
    public HopDongThueDTO getById(@PathVariable String maHdt) {
        return hopDongThueService.getById(maHdt);
    }

   
    @PostMapping
    public HopDongThueDTO create(@RequestBody HopDongThueDTO dto) {
        return hopDongThueService.create(dto);
    }

   
    @PutMapping("/{maHdt}")
    public HopDongThueDTO update(@PathVariable String maHdt, @RequestBody HopDongThueDTO dto) {
        return hopDongThueService.update(maHdt, dto);
    }

   
    @DeleteMapping("/{maHdt}")
    public void delete(@PathVariable String maHdt) {
        hopDongThueService.delete(maHdt);
    }
}