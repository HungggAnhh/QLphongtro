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
@RequestMapping("/api/phongtro")
public class PhongTroController {

    @Autowired
    private PhongTroService service;

    @GetMapping
    public ResponseEntity<List<PhongTroDTO>> getAll() {
        List<PhongTroDTO> dtos = service.getAll();
        return new ResponseEntity<>(dtos, HttpStatus.OK);
    }

    @GetMapping("/{maPT}")
    public ResponseEntity<PhongTroDTO> getById(@PathVariable String maPT) {
        PhongTroDTO dto = service.getById(maPT);
        return new ResponseEntity<>(dto, HttpStatus.OK);
    }

    @PostMapping
    public ResponseEntity<PhongTroDTO> create(@Validated @RequestBody PhongTroDTO dto) {
        PhongTroDTO createdDto = service.create(dto);
        return new ResponseEntity<>(createdDto, HttpStatus.CREATED);
    }

    @PutMapping("/{maPT}")
    public ResponseEntity<PhongTroDTO> update(@PathVariable String maPT, @Validated @RequestBody PhongTroDTO dto) {
        PhongTroDTO updatedDto = service.update(maPT, dto);
        return new ResponseEntity<>(updatedDto, HttpStatus.OK);
    }

    @DeleteMapping("/{maPT}")
    public ResponseEntity<Void> delete(@PathVariable String maPT) {
        service.delete(maPT);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }


}
