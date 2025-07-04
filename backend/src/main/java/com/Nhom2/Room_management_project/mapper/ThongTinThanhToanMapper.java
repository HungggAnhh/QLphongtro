
package com.Nhom2.Room_management_project.mapper;


import com.Nhom2.Room_management_project.dto.ThongTinThanhToanDTO;
import com.Nhom2.Room_management_project.entity.ThongTinThanhToan;


public class ThongTinThanhToanMapper {

  
    public static ThongTinThanhToanDTO toDTO(ThongTinThanhToan entity) {
        if (entity == null) return null;

        ThongTinThanhToanDTO dto = new ThongTinThanhToanDTO();
        dto.setMaTt(entity.getMaTt());
        dto.setMaKt(entity.getMaKt());
        dto.setMaPt(entity.getMaPt());
        dto.setThangNam(entity.getThangNam());
        dto.setTienPhong(entity.getTienPhong());
        dto.setTienDien(entity.getTienDien());
        dto.setTienNuoc(entity.getTienNuoc());
        dto.setTienDichVu(entity.getTienDichVu());
        dto.setTongTien(entity.getTongTien());
        dto.setDaThanhToan(entity.getDaThanhToan());
        dto.setNgayThanhToan(entity.getNgayThanhToan());
        return dto;
    }

    public static ThongTinThanhToan toEntity(ThongTinThanhToanDTO dto) {
        if (dto == null) return null;

        ThongTinThanhToan entity = new ThongTinThanhToan();
        entity.setMaTt(dto.getMaTt());
        entity.setMaKt(dto.getMaKt());
        entity.setMaPt(dto.getMaPt());
        entity.setThangNam(dto.getThangNam());
        entity.setTienPhong(dto.getTienPhong());
        entity.setTienDien(dto.getTienDien());
        entity.setTienNuoc(dto.getTienNuoc());
        entity.setTienDichVu(dto.getTienDichVu());
        entity.setTongTien(dto.getTongTien());
        entity.setDaThanhToan(dto.getDaThanhToan());
        entity.setNgayThanhToan(dto.getNgayThanhToan());
        return entity;
    }
}