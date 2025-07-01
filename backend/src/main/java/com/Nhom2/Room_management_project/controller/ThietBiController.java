/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.Nhom2.Room_management_project.dto.ThietBiDTO;
import com.Nhom2.Room_management_project.service.ThietBiService;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.PutMapping;




/**
 *
 * @author ASUS
 */
@RestController
@RequestMapping("/api/thiet-bi")
//@CrossOrigin(origin = "*")
public class ThietBiController {

    @Autowired
    private ThietBiService thietBiService;

    @GetMapping
    public List<ThietBiDTO> getAll() {
        return thietBiService.getAll();
    }

    @GetMapping("/{maTb}")
    public ThietBiDTO getById(@PathVariable String maTb) {
        return thietBiService.getById(maTb);
    }

    @PostMapping("/{maTb}")
    public ThietBiDTO create(@RequestBody ThietBiDTO dto) {
        //TODO: process POST request

        return thietBiService.create(dto);
    }
    
    @PutMapping("/{maTb}")
    public ThietBiDTO update(@PathVariable String maTb, @RequestBody ThietBiDTO dto) {
        //TODO: process PUT request

        return thietBiService.update(maTb, dto);
    }
    
    @DeleteMapping("/{maTb}")
    public void delete(@PathVariable String maTb) {
        thietBiService.delete(maTb);
    }
    
    

}
