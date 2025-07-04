/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.mapper;

import com.Nhom2.Room_management_project.dto.HopDongThueDTO;
import com.Nhom2.Room_management_project.entity.HopDongThue;


public class HopDongThueMapper {

 
    public static HopDongThueDTO toDTO(HopDongThue entity) {
        if (entity == null) return null;

        HopDongThueDTO dto = new HopDongThueDTO();
        dto.setMaHdt(entity.getMaHdt());
        dto.setMaKt(entity.getMaKt());
        dto.setNgayLap(entity.getNgayLap());
        dto.setTrangThai(entity.getTrangThai());
        dto.setTienCoc(entity.getTienCoc());
        dto.setDaTraCoc(entity.getDaTraCoc());
        return dto;
    }

    public static HopDongThue toEntity(HopDongThueDTO dto) {
        if (dto == null) return null;

        HopDongThue entity = new HopDongThue();
        entity.setMaHdt(dto.getMaHdt());
        entity.setMaKt(dto.getMaKt());
        entity.setNgayLap(dto.getNgayLap());
        entity.setTrangThai(dto.getTrangThai());
        entity.setTienCoc(dto.getTienCoc());
        entity.setDaTraCoc(dto.getDaTraCoc());
        return entity;
    }
}