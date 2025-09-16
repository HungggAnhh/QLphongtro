package com.Nhom2.Room_management_project.mapper;

import org.springframework.stereotype.Component;

import com.Nhom2.Room_management_project.dto.BaiDangDTO;
import com.Nhom2.Room_management_project.entity.HinhAnhBaiDang;

@Component
public class BaiDangMapper {
    public HinhAnhBaiDang toEntity(BaiDangDTO dto) {
        HinhAnhBaiDang e = new HinhAnhBaiDang();
        e.setMaPhong(dto.getMaPhong());
        e.setMaKhu(dto.getMaKhu());
        e.setTenPhong(dto.getTenPhong());
        e.setDiaChi(dto.getDiaChi());
        e.setKichThuoc(dto.getKichThuoc());
        e.setLoaiPhong(dto.getLoaiPhong());
        e.setWcRieng(dto.isWcRieng());
        e.setMoTa(dto.getMoTa());
        e.setTienNghi(dto.getTienNghi());
        e.setGiaTien(dto.getGiaTien());

        // Ưu tiên tên người liên hệ
        String tenLH = dto.getTenNguoiLienHe();
        if (tenLH == null || tenLH.isBlank()) {
            tenLH = dto.getTenNguoiDang();
        }
        e.setTenNguoiLienHe(tenLH);
        e.setTenNguoiDang(dto.getTenNguoiDang());

        e.setSoDienThoai(dto.getSoDienThoai());
        e.setEmail(dto.getEmail());
        e.setTrangThai(dto.getTrangThai());

        return e;
    }
}
