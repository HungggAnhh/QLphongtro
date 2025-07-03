/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.mapper;

import com.Nhom2.Room_management_project.dto.DichVuDTO;
import com.Nhom2.Room_management_project.entity.DichVu;

/**
 *
 * @author ASUS
 */
public class DichVuMapper {

    public static DichVuDTO toDTO(DichVu entity) {
        if (entity == null)
            return null;
        DichVuDTO dto = new DichVuDTO();
        dto.setMaDv(entity.getMaDv());
        dto.setTenDv(entity.getTenDv());
        dto.setDonGia(entity.getDonGia());
        dto.setDonViTinh(entity.getDonViTinh());
        return dto;
    }

    public static DichVu toEntity(DichVuDTO dto) {
        if (dto == null)
            return null;
        DichVu entity = new DichVu();
        entity.setMaDv(dto.getMaDv());
        entity.setTenDv(dto.getTenDv());
        entity.setDonGia(dto.getDonGia());
        entity.setDonViTinh(dto.getDonViTinh());
        return entity;
    }

}

