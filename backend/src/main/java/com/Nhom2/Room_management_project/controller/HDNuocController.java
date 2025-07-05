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

import com.Nhom2.Room_management_project.dto.HDNuocDTO;
import com.Nhom2.Room_management_project.service.HDNuocService;


@RestController
@RequestMapping("/api/hd-nuoc")
@CrossOrigin(origins = "*")
public class HDNuocController {

    @Autowired
    private HDNuocService hdNuocService;

   
    @GetMapping
    public List<HDNuocDTO> getAll() {
        return hdNuocService.getAll();
    }

   
    @GetMapping("/{maHdNuoc}")
    public HDNuocDTO getById(@PathVariable String maHdNuoc) {
        return hdNuocService.getById(maHdNuoc);
    }

    @PostMapping
    public HDNuocDTO create(@RequestBody HDNuocDTO dto) {
        return hdNuocService.create(dto);
    }

   
    @PutMapping("/{maHdNuoc}")
    public HDNuocDTO update(@PathVariable String maHdNuoc, @RequestBody HDNuocDTO dto) {
        return hdNuocService.update(maHdNuoc, dto);
    }

    @DeleteMapping("/{maHdNuoc}")
    public void delete(@PathVariable String maHdNuoc) {
        hdNuocService.delete(maHdNuoc);
    }
}