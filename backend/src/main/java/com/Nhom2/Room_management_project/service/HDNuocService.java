/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Interface.java to edit this template
 */

package com.Nhom2.Room_management_project.service;

import java.util.List;

import com.Nhom2.Room_management_project.dto.HDNuocDTO;

public interface HDNuocService {

    List<HDNuocDTO> getAll();

    HDNuocDTO getById(String maHdNuoc);

    HDNuocDTO create(HDNuocDTO dto);

    HDNuocDTO update(String maHdNuoc, HDNuocDTO dto);

    void delete(String maHdNuoc);
}