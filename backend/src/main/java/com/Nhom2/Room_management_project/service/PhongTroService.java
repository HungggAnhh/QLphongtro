/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.service;

import java.util.List;

import com.Nhom2.Room_management_project.dto.PhongTroDTO;
import com.Nhom2.Room_management_project.entity.PhongTro;

/**
 *
 * @author ASUS
 */
public interface PhongTroService {
    List<PhongTroDTO> getAll();

    PhongTroDTO getById(String maPt);

    PhongTroDTO create(PhongTroDTO dto);

    PhongTroDTO update(String maPt, PhongTroDTO dto);

    void delete(String maPt);
}