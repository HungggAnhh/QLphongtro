/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.service;

import java.util.List;

import com.Nhom2.Room_management_project.dto.KhachTroDTO;

/**
 *
 * @author ASUS
 */
public interface KhachTroService {
    List<KhachTroDTO> getAll();
    KhachTroDTO getById(String maKT);
    List<KhachTroDTO> getByMaPhong(String maPT);
    KhachTroDTO create(KhachTroDTO dto);
    KhachTroDTO update(String maKT, KhachTroDTO dto);
    void delete(String maKT);
}
