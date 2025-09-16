package com.Nhom2.Room_management_project.mapper;

import com.Nhom2.Room_management_project.dto.BaiDangDTO;
import com.Nhom2.Room_management_project.entity.BaiDang;
import org.springframework.stereotype.Component;

@Component
public class BaiDangMapper {

    public BaiDang toEntity(BaiDangDTO dto) {
        if (dto == null) return new BaiDang();

        BaiDang b = new BaiDang();
        b.setMaPhong(dto.getMaPhong());
        b.setMaKhu(dto.getMaKhu());
        b.setTenPhong(dto.getTenPhong());
        b.setDiaChi(dto.getDiaChi());
        b.setKichThuoc(dto.getKichThuoc());
        b.setLoaiPhong(dto.getLoaiPhong());

        // Nếu DTO là boolean (primitive) -> auto-box ok
        try {
            // nếu DTO có isWcRieng()
            b.setWcRieng((boolean) dto.getClass().getMethod("isWcRieng").invoke(dto));
        } catch (Exception e) {
            // nếu DTO có getWcRieng() -> Boolean
            try {
                Boolean v = (Boolean) dto.getClass().getMethod("getWcRieng").invoke(dto);
                b.setWcRieng(Boolean.TRUE.equals(v));
            } catch (Exception ignore) {
                b.setWcRieng(false);
            }
        }

        b.setMoTa(dto.getMoTa());
        b.setTienNghi(dto.getTienNghi());

        // getGiaTien() đang là int (primitive) => KHÔNG check null
        try {
            int gia = (int) dto.getClass().getMethod("getGiaTien").invoke(dto);
            b.setGiaTien(gia);
        } catch (Exception e) {
            b.setGiaTien(0);
        }

        b.setTenNguoiLienHe(dto.getTenNguoiLienHe());
        b.setSoDienThoai(dto.getSoDienThoai());
        b.setEmail(dto.getEmail());
        b.setTrangThai(dto.getTrangThai());
        b.setTenNguoiDang(dto.getTenNguoiDang());

        // Không set ngayDang từ DTO -> @PrePersist sẽ fill nếu null
        return b;
    }
}
