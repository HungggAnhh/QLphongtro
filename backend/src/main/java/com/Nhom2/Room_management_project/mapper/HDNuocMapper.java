/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.mapper;


import com.Nhom2.Room_management_project.dto.HDNuocDTO;
import com.Nhom2.Room_management_project.entity.HDNuoc;


public class HDNuocMapper {

   
     
    public static HDNuocDTO toDTO(HDNuoc entity) {
        if (entity == null) return null;

        HDNuocDTO dto = new HDNuocDTO();
        dto.setMaHdNuoc(entity.getMaHdNuoc());
        dto.setMaPt(entity.getMaPt());
        dto.setChiSoCu(entity.getChiSoCu());
        dto.setChiSoMoi(entity.getChiSoMoi());
        dto.setSoM3TieuThu(entity.getSoM3TieuThu());
        dto.setTongTien(entity.getTongTien());
        dto.setThang(entity.getThang());
        return dto;
    }

    public static HDNuoc toEntity(HDNuocDTO dto) {
        if (dto == null) return null;

        HDNuoc entity = new HDNuoc();
        entity.setMaHdNuoc(dto.getMaHdNuoc());
        entity.setMaPt(dto.getMaPt());
        entity.setChiSoCu(dto.getChiSoCu());
        entity.setChiSoMoi(dto.getChiSoMoi());
        entity.setSoM3TieuThu(dto.getSoM3TieuThu());
        entity.setTongTien(dto.getTongTien());
        entity.setThang(dto.getThang());
        return entity;
    }
}