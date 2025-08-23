package com.Nhom2.Room_management_project.mapper;


import com.Nhom2.Room_management_project.dto.NguoiDungDTO;
import com.Nhom2.Room_management_project.entity.NguoiDung;

public class NguoiDungMapper {

    // Convert Entity -> DTO
    public static NguoiDungDTO toDTO(NguoiDung entity) {
        if (entity == null) return null;

        return new NguoiDungDTO(
            entity.getId(),
            entity.getTenDangNhap(),
            entity.getEmail(),
            entity.getVaiTro(),
            entity.getNgayTao()
        );
    }

    // Convert DTO -> Entity
    public static NguoiDung toEntity(NguoiDungDTO dto) {
        if (dto == null) return null;

        NguoiDung entity = new NguoiDung();
        entity.setId(dto.getId());
        entity.setTenDangNhap(dto.getTenDangNhap());
        entity.setEmail(dto.getEmail());
        entity.setVaiTro(dto.getVaiTro());
        entity.setNgayTao(dto.getNgayTao());
        return entity;
    }
}