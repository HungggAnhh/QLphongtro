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

import com.Nhom2.Room_management_project.dto.ThietBiPhongDTO;
import com.Nhom2.Room_management_project.service.ThietBiPhongService;

@RestController
@RequestMapping("/api/thiet-bi-phong")
@CrossOrigin(origins = "*")
public class ThietBiPhongController {

    @Autowired
    private ThietBiPhongService service;

 
    @GetMapping
    public List<ThietBiPhongDTO> getAll() {
        return service.getAll();
    }

    @GetMapping("/{maTb}/{maPt}")
    public ThietBiPhongDTO getById(@PathVariable String maTb, @PathVariable String maPt) {
        return service.getById(maTb, maPt);
    }

   
    @PostMapping
    public ThietBiPhongDTO create(@RequestBody ThietBiPhongDTO dto) {
        return service.create(dto);
    }

  
    @PutMapping("/{maTb}/{maPt}")
    public ThietBiPhongDTO update(
            @PathVariable String maTb,
            @PathVariable String maPt,
            @RequestBody ThietBiPhongDTO dto) {
        return service.update(maTb, maPt, dto);
    }

   
    @DeleteMapping("/{maTb}/{maPt}")
    public void delete(@PathVariable String maTb, @PathVariable String maPt) {
        service.delete(maTb, maPt);
    }
}