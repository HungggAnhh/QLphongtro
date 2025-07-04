/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Interface.java to edit this template
 */

package com.Nhom2.Room_management_project.service;

import java.util.List;

import com.Nhom2.Room_management_project.dto.HopDongThueDTO;

public interface HopDongThueService {

    List<HopDongThueDTO> getAll();

    HopDongThueDTO getById(String maHdt);

    HopDongThueDTO create(HopDongThueDTO dto);

    HopDongThueDTO update(String maHdt, HopDongThueDTO dto);

    void delete(String maHdt);
}