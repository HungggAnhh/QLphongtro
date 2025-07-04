/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.mapper;

import com.Nhom2.Room_management_project.dto.ThietBiPhongDTO;
import com.Nhom2.Room_management_project.entity.ThietBiPhong;
import com.Nhom2.Room_management_project.entity.ThietBiPhongKey;


public class ThietBiPhongMapper {

    
    public static ThietBiPhongDTO toDTO(ThietBiPhong entity) {
        if (entity == null || entity.getId() == null) return null;

        ThietBiPhongDTO dto = new ThietBiPhongDTO();
        dto.setMaTb(entity.getId().getMaTb());
        dto.setMaPt(entity.getId().getMaPt());
        dto.setNgayCap(entity.getNgayCap());
        dto.setSoLuong(entity.getSoLuong());
        dto.setTinhTrang(entity.getTinhTrang());
        return dto;
    }

    public static ThietBiPhong toEntity(ThietBiPhongDTO dto) {
        if (dto == null) return null;

        ThietBiPhongKey key = new ThietBiPhongKey(dto.getMaTb(), dto.getMaPt());

        ThietBiPhong entity = new ThietBiPhong();
        entity.setId(key);
        entity.setNgayCap(dto.getNgayCap());
        entity.setSoLuong(dto.getSoLuong());
        entity.setTinhTrang(dto.getTinhTrang());
        return entity;
    }
}