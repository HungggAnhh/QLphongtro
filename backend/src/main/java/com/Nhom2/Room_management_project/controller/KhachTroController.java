/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.controller;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.Nhom2.Room_management_project.dto.KhachTroDTO;
import com.Nhom2.Room_management_project.service.KhachTroService;
/**
 *
 * @author ASUS
 */
@RestController
@RequestMapping("/api/khach-tro")
public class KhachTroController {

    private final KhachTroService khachTroService;

    @Autowired
    public KhachTroController(KhachTroService khachTroService) {
        this.khachTroService = khachTroService;
    }

    @GetMapping
    public List<KhachTroDTO> getAll() {
        return khachTroService.getAll();
    }

    @GetMapping("/{maKT}")
    public ResponseEntity<KhachTroDTO> getById(@PathVariable String maKT) {
        return ResponseEntity.ok(khachTroService.getById(maKT));
    }

    @GetMapping("/phong/{maPT}")
    public List<KhachTroDTO> getByPhong(@PathVariable String maPT) {
        return khachTroService.getByMaPhong(maPT);
    }

    @PostMapping
    public ResponseEntity<KhachTroDTO> create(@RequestBody KhachTroDTO dto) {
        return new ResponseEntity<>(khachTroService.create(dto), HttpStatus.CREATED);
    }

    @PutMapping("/{maKT}")
    public ResponseEntity<KhachTroDTO> update(@PathVariable String maKT, @RequestBody KhachTroDTO dto) {
        return ResponseEntity.ok(khachTroService.update(maKT, dto));
    }

    @DeleteMapping("/{maKT}")
    public ResponseEntity<Void> delete(@PathVariable String maKT) {
        khachTroService.delete(maKT);
        return ResponseEntity.noContent().build();
    }
}

