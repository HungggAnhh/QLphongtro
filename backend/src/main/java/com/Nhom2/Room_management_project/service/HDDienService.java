/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Interface.java to edit this template
 */

package com.Nhom2.Room_management_project.service;

import java.util.List;

import com.Nhom2.Room_management_project.dto.HDDienDTO;

public interface HDDienService {

    List<HDDienDTO> getAll();

    HDDienDTO getById(String maHdDien);

    HDDienDTO create(HDDienDTO dto);

    HDDienDTO update(String maHdDien, HDDienDTO dto);

    void delete(String maHdDien);
}