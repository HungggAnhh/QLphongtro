/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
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
@CrossOrigin(origins = "*")
public class KhachTroController {

    @Autowired
    private KhachTroService khachTroService;

    @GetMapping()
    public List<KhachTroDTO> getAll() {
        return khachTroService.getAll();
    }



    //lay khach tro theo ma

    @GetMapping("/{maKt}")
    public KhachTroDTO getById(@PathVariable String maKt) {
        return khachTroService.getById(maKt);
    }

    // tao moi khach tro
    @PostMapping()
    public KhachTroDTO create(@RequestBody KhachTroDTO dto) {
        //TODO: process POST request

        return khachTroService.create(dto);
    }
    

    // cap nhat thong tin khach tro
    @PutMapping("/{maKt}")
    public KhachTroDTO update(@PathVariable String maKt, @RequestBody KhachTroDTO dto) {
        //TODO: process PUT request

        return khachTroService.update(maKt, dto);
    }
    
    @PutMapping("/{maKt}/chuyen-phong/{maPtMoi}")
    public ResponseEntity<Void> chuyenPhong(@PathVariable String maKt, @PathVariable String maPtMoi) {
        khachTroService.chuyenPhong(maKt, maPtMoi);
        return ResponseEntity.ok().build();
    }


    @DeleteMapping("/{maKt}")
    public void delete(@PathVariable String maKt) {
        khachTroService.delete(maKt);
    }
    

    
    


    

}
