/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.mapper;


import com.Nhom2.Room_management_project.dto.KhuDTO;
import com.Nhom2.Room_management_project.entity.Khu;

/**
 *
 * @author ASUS
 */
public class KhuMapper {

    public static KhuDTO toDTO(Khu entity) {
        if (entity == null)
            return null;
        KhuDTO dto = new KhuDTO();
        dto.setMaKhu(entity.getMaKhu());
        dto.setTenKhu(entity.getTenKhu());
        dto.setGiaTien(entity.getGiaTien());
        return dto;
    }

    public static Khu toEntity(KhuDTO dto) {
        if (dto == null)
            return null;
        Khu entity = new Khu();
        entity.setMaKhu(dto.getMaKhu());
        entity.setTenKhu(dto.getTenKhu());
        entity.setGiaTien(dto.getGiaTien());
        return entity;
    }

}
