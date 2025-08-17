/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.mapper;

import com.Nhom2.Room_management_project.dto.HDDienDTO;
import com.Nhom2.Room_management_project.entity.HDDien;


public class HDDienMapper {

    
    public static HDDienDTO toDTO(HDDien entity) {
        if (entity == null) return null;

        HDDienDTO dto = new HDDienDTO();
        dto.setMaHdDien(entity.getMaHdDien());
        dto.setMaPt(entity.getMaPt());
        dto.setChiSoCu(entity.getChiSoCu());
        dto.setChiSoMoi(entity.getChiSoMoi());
        dto.setSoKWTieuThu(entity.getSoKWTieuThu());
        dto.setTongTien(entity.getTongTien());
        dto.setThang(entity.getThang());
        return dto;
    }

    
    public static HDDien toEntity(HDDienDTO dto) {
        if (dto == null) return null;

        HDDien entity = new HDDien();
        entity.setMaHdDien(dto.getMaHdDien());
        entity.setMaPt(dto.getMaPt());
        entity.setChiSoCu(dto.getChiSoCu());
        entity.setChiSoMoi(dto.getChiSoMoi());
        entity.setSoKWTieuThu(dto.getSoKWTieuThu());
        entity.setTongTien(dto.getTongTien());
        entity.setThang(dto.getThang());
        return entity;
    }
}