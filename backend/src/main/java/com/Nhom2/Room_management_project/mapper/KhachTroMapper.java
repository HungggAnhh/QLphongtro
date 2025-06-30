/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.mapper;

import org.springframework.boot.autoconfigure.kafka.KafkaProperties;

import com.Nhom2.Room_management_project.dto.KhachTroDTO;
import com.Nhom2.Room_management_project.entity.KhachTro;

/**
 *
 * @author ASUS
 */
public class KhachTroMapper {
    public static KhachTroDTO toDTO(KhachTro entity) {
        if (entity == null)
            return null;

        KhachTroDTO dto = new KhachTroDTO();
        dto.setMaKt(entity.getMaKt());
        dto.setMaPt(entity.getMaPt());
        dto.setHoTen(entity.getHoTen());
        dto.setNgaySinh(entity.getNgaySinh());
        dto.setCccd(entity.getCccd());
        dto.setGioiTinh(entity.getGioiTinh());
        dto.setQueQuan(entity.getQueQuan());
        dto.setSdt(entity.getSdt());

        return dto;
    }
    
    public static KhachTro toEntity(KhachTroDTO dto) {
        if (dto == null)
            return null;
        KhachTro entity = new KhachTro();
           entity.setMaKt(dto.getMaKt());
        entity.setMaPt(dto.getMaPt());
        entity.setHoTen(dto.getHoTen());
        entity.setNgaySinh(dto.getNgaySinh());
        entity.setCccd(dto.getCccd());
        entity.setGioiTinh(dto.getGioiTinh());
        entity.setQueQuan(dto.getQueQuan());
        entity.setSdt(dto.getSdt());
        return entity;
        
    }


}
