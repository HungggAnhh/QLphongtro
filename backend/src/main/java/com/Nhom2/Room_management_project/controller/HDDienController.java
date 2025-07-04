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

import com.Nhom2.Room_management_project.dto.HDDienDTO;
import com.Nhom2.Room_management_project.service.HDDienService;


@RestController
@RequestMapping("/api/hd-dien")
@CrossOrigin(origins = "*")
public class HDDienController {

    @Autowired
    private HDDienService hdDienService;

   
    @GetMapping
    public List<HDDienDTO> getAll() {
        return hdDienService.getAll();
    }

    
    @GetMapping("/{maHdDien}")
    public HDDienDTO getById(@PathVariable String maHdDien) {
        return hdDienService.getById(maHdDien);
    }


    @PostMapping
    public HDDienDTO create(@RequestBody HDDienDTO dto) {
        return hdDienService.create(dto);
    }

   
    @PutMapping("/{maHdDien}")
    public HDDienDTO update(@PathVariable String maHdDien, @RequestBody HDDienDTO dto) {
        return hdDienService.update(maHdDien, dto);
    }

   
    @DeleteMapping("/{maHdDien}")
    public void delete(@PathVariable String maHdDien) {
        hdDienService.delete(maHdDien);
    }
}