/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.service;

import java.util.List;

import com.Nhom2.Room_management_project.dto.PhongTroDTO;

/**
 *
 * @author ASUS
 */
public interface PhongTroService {
    List<PhongTroDTO> getAll();
    PhongTroDTO getById(String maPT);
    PhongTroDTO create(PhongTroDTO dto);
    PhongTroDTO update(String maPT, PhongTroDTO dto);
    void delete(String maPT);

    
} 