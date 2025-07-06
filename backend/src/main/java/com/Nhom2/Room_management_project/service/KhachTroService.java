/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Interface.java to edit this template
 */

package com.Nhom2.Room_management_project.service;

import java.util.List;

import com.Nhom2.Room_management_project.dto.KhachTroDTO;

/**
 *
 * @author ASUS
 */
public interface KhachTroService {

    public void chuyenPhong(String maKt, String maPhongMoi);

    List<KhachTroDTO> getAll();

    KhachTroDTO getById(String maKt);

    KhachTroDTO create(KhachTroDTO dto);

    KhachTroDTO update(String maKt, KhachTroDTO dto);

    void delete(String maKt);
}
