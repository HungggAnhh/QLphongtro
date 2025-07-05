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

import com.Nhom2.Room_management_project.dto.KhuDTO;
import com.Nhom2.Room_management_project.service.KhuService;


@RestController
@RequestMapping("/api/khu")
@CrossOrigin(origins = "*")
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