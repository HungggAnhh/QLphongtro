/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Interface.java to edit this template
 */

package com.Nhom2.Room_management_project.service;

import java.util.List;

import com.Nhom2.Room_management_project.dto.ThietBiDTO;

/**
 *
 * @author ASUS
 */
public interface ThietBiService {
    List<ThietBiDTO> getAll();

    ThietBiDTO getById(String maTb);

    ThietBiDTO create(ThietBiDTO dto);

    ThietBiDTO update(String maTb, ThietBiDTO dto);

    void delete(String maTb);

}
