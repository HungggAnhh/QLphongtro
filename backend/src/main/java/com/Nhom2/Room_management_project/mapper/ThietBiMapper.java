/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.mapper;

import com.Nhom2.Room_management_project.dto.ThietBiDTO;
import com.Nhom2.Room_management_project.entity.ThietBi;

/**
 *
 * @author ASUS
 */
public class ThietBiMapper {

    public static ThietBiDTO toDTO(ThietBi entity) {
        if (entity == null)
            return null;
        ThietBiDTO dto = new ThietBiDTO();
        dto.setMaTb(entity.getMaTb());
        dto.setTenTb(entity.getTenTb());
        dto.setSoLuong(entity.getSoLuong());
        dto.setTinhTrang(entity.getTinhTrang());
        dto.setNgayMua(entity.getNgayMua());
        dto.setGia(entity.getGia());
        return dto;
    }

     public static ThietBi toEntity(ThietBiDTO dto) {
        if (dto == null)
            return null;
        ThietBi entity = new ThietBi();
        entity.setMaTb(dto.getMaTb());
        entity.setMaTb(dto.getMaTb());
        entity.setTenTb(dto.getTenTb());
        entity.setSoLuong(dto.getSoLuong());
        entity.setTinhTrang(dto.getTinhTrang());
        entity.setNgayMua(dto.getNgayMua());
        entity.setGia(dto.getGia());
        return entity;
    }

}
