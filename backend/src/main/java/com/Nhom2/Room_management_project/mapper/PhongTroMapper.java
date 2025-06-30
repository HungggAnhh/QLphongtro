
package com.Nhom2.Room_management_project.mapper;

import com.Nhom2.Room_management_project.dto.PhongTroDTO;
import com.Nhom2.Room_management_project.entity.PhongTro;


/**
 * 
 */

public class PhongTroMapper {
    public static PhongTroDTO toDTO(PhongTro entity) {
        if (entity == null) {
            return null;
        }
        PhongTroDTO dto = new PhongTroDTO();
        dto.setMaPt(entity.getMaPt());
        dto.setMaKhu(entity.getMaKhu());
        dto.setTenPhong(entity.getTenPhong());
        dto.setSlToiDa(entity.getSlToiDa());
        dto.setTrangThai(entity.getTrangThai());
        dto.setTrangThaiThue(entity.getTrangThaiThue());
        dto.setSoLuongHienTai(entity.getSoLuongHienTai());
        return dto;
    }


    //convert sang entity
    public static PhongTro toEntity(PhongTroDTO dto) {
        if (dto == null) {
            return null;
        }

        PhongTro entity = new PhongTro();
        entity.setMaPt(dto.getMaPt());
        entity.setMaKhu(dto.getMaKhu());
        entity.setTenPhong(dto.getTenPhong());
        entity.setSlToiDa(dto.getSlToiDa());
        entity.setTrangThai(dto.getTrangThai());
        entity.setTrangThaiThue(dto.getTrangThaiThue());
        entity.setSoLuongHienTai(dto.getSoLuongHienTai());
        return entity;
    }


}