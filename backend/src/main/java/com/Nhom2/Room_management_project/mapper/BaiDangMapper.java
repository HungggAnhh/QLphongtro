package com.Nhom2.Room_management_project.mapper;

<<<<<<< HEAD
import org.springframework.stereotype.Component;

import com.Nhom2.Room_management_project.dto.BaiDangDTO;
import com.Nhom2.Room_management_project.entity.BaiDang;

@Component
public class BaiDangMapper {
    public BaiDang toEntity(BaiDangDTO dto) {
        BaiDang e = new BaiDang();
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
=======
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
>>>>>>> 0e7ff799e9f7b4896f0b92ecb02ad18cd5fa1e81
    }
}
