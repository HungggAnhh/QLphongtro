/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.controller;

import com.Nhom2.Room_management_project.dto.KhuDTO;
import com.Nhom2.Room_management_project.service.KhuService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;


@RestController
@RequestMapping("/api/khu")
//@CrossOrigin(origins = "*")
public class KhuController {

    @Autowired
    private KhuService khuService;

    @GetMapping
    public List<KhuDTO> getAll() {
        return khuService.getAll();
    }

  
    @GetMapping("/{maKhu}")
    public KhuDTO getById(@PathVariable String maKhu) {
        return khuService.getById(maKhu);
    }

   
    @PostMapping
    public KhuDTO create(@RequestBody KhuDTO dto) {
        return khuService.create(dto);
    }

   
    @PutMapping("/{maKhu}")
    public KhuDTO update(@PathVariable String maKhu, @RequestBody KhuDTO dto) {
        return khuService.update(maKhu, dto);
    }

    @DeleteMapping("/{maKhu}")
    public void delete(@PathVariable String maKhu) {
        khuService.delete(maKhu);
    }
}