/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.Nhom2.Room_management_project.dto.PhongTroDTO;
import com.Nhom2.Room_management_project.service.PhongTroService;

/**
 *
 * @author ASUS
 */
@RestController
@RequestMapping("/api/phong")
public class PhongTroController {

    private final PhongTroService phongTroService;

    @Autowired
    public PhongTroController(PhongTroService phongTroService) {
        this.phongTroService = phongTroService;
    }

    @GetMapping
    public List<PhongTroDTO> getAll() {
        return phongTroService.getAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<PhongTroDTO> getById(@PathVariable String id) {
        return ResponseEntity.ok(phongTroService.getById(id));
    }

    @PostMapping
    public ResponseEntity<PhongTroDTO> create(@RequestBody PhongTroDTO dto) {
        return new ResponseEntity<>(phongTroService.create(dto), HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<PhongTroDTO> update(@PathVariable String id, @RequestBody PhongTroDTO dto) {
        return ResponseEntity.ok(phongTroService.update(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable String id) {
        phongTroService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
