package com.Nhom2.Room_management_project.mapper;

import com.Nhom2.Room_management_project.dto.DichVuPhongDTO;
import com.Nhom2.Room_management_project.entity.DichVuPhong;
import com.Nhom2.Room_management_project.entity.DichVuPhongKey;

/**
 * Mapper cho bảng dich_vu_phong – chuyển đổi giữa DTO và Entity
 */
public class DichVuPhongMapper {

    public static DichVuPhongDTO toDTO(DichVuPhong entity) {
        if (entity == null || entity.getId() == null)
            return null;

        DichVuPhongDTO dto = new DichVuPhongDTO();
        dto.setMaDv(entity.getId().getMaDv());
        dto.setMaPt(entity.getId().getMaPt());
        dto.setThoiGianTao(entity.getId().getThoiGianTao());
        dto.setTrangThai(entity.getTrangThai());
        return dto;
    }

    public static DichVuPhong toEntity(DichVuPhongDTO dto) {
        if (dto == null)
            return null;

        DichVuPhongKey key = new DichVuPhongKey();
        key.setMaDv(dto.getMaDv());
        key.setMaPt(dto.getMaPt());
        key.setThoiGianTao(dto.getThoiGianTao());

        DichVuPhong entity = new DichVuPhong();
        entity.setId(key);
        entity.setTrangThai(dto.getTrangThai());
        return entity;
    }
}