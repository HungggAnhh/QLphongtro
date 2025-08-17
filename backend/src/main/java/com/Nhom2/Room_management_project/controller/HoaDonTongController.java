package com.Nhom2.Room_management_project.controller;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.Nhom2.Room_management_project.dto.HoaDonTongDTO;
import com.Nhom2.Room_management_project.entity.HDDien;
import com.Nhom2.Room_management_project.entity.HDNuoc;
import com.Nhom2.Room_management_project.repository.HDDienRepository;
import com.Nhom2.Room_management_project.repository.HDNuocRepository;
@RestController
@RequestMapping("/api/hoa-don")
public class HoaDonTongController {

    @Autowired
    private HDDienRepository hdDienRepository;

    @Autowired
    private HDNuocRepository hdNuocRepository;

    // Lấy tất cả hóa đơn (có sẵn)
    @GetMapping
    public List<HoaDonTongDTO> getAllHoaDonTong() {
        List<HDDien> listDien = hdDienRepository.findAll();
        List<HDNuoc> listNuoc = hdNuocRepository.findAll();

        Map<String, HoaDonTongDTO> map = new HashMap<>();

        // Ghép hóa đơn điện
        for (HDDien d : listDien) {
            HoaDonTongDTO dto = new HoaDonTongDTO();
            dto.setMaPhong(d.getMaPt());
            dto.setThang(d.getThang()); // TODO: sau này lấy từ DB
            dto.setDienCu(d.getChiSoCu());
            dto.setDienMoi(d.getChiSoMoi());
            dto.setDienTieuThu(d.getSoKWTieuThu() != null ? d.getSoKWTieuThu() : 0);
            dto.setTienDien(d.getTongTien());
            dto.setTongTien(d.getTongTien() != null ? d.getTongTien() : 0);
            map.put(d.getMaPt(), dto);
        }

        // Ghép hóa đơn nước
        for (HDNuoc n : listNuoc) {
            HoaDonTongDTO dto = map.getOrDefault(n.getMaPt(), new HoaDonTongDTO());
            dto.setMaPhong(n.getMaPt());
            dto.setThang(n.getThang());
            dto.setNuocCu(n.getChiSoCu());
            dto.setNuocMoi(n.getChiSoMoi());
            dto.setNuocTieuThu(n.getSoM3TieuThu() != null ? n.getSoM3TieuThu() : 0);
            dto.setTienNuoc(n.getTongTien() != null ? n.getTongTien() : 0);

            int tong = (dto.getTienDien() != null ? dto.getTienDien() : 0) +
                       (dto.getTienNuoc() != null ? dto.getTienNuoc() : 0);
            dto.setTongTien(tong);

            map.put(n.getMaPt(), dto);
        }

        return new ArrayList<>(map.values());
    }

    // 👉 Thêm API POST để tạo hóa đơn
    @PostMapping
    public HoaDonTongDTO createHoaDon(@RequestBody HoaDonTongDTO dto) {

        Integer dienTieuThu = (dto.getDienMoi() != null && dto.getDienCu() != null)
            ? dto.getDienMoi() - dto.getDienCu()
            : 0;
        Integer tienDien = dienTieuThu * 3500;

        // Tạo hóa đơn điện
        HDDien hdDien = new HDDien();
        hdDien.setMaHdDien("HD_D" + System.currentTimeMillis()); // sinh mã tạm
        hdDien.setMaPt(dto.getMaPhong());
        hdDien.setChiSoCu(dto.getDienCu());
        hdDien.setChiSoMoi(dto.getDienMoi());
        hdDien.setSoKWTieuThu(dto.getDienTieuThu());
        hdDien.setTongTien(dto.getTienDien());
        hdDien.setThang(dto.getThang());
        hdDienRepository.save(hdDien);

        Integer nuocTieuThu = (dto.getNuocMoi() != null && dto.getNuocCu() != null)
            ? dto.getNuocMoi() - dto.getNuocCu()
            : 0;
        Integer tienNuoc = nuocTieuThu * 18000;

        // Tạo hóa đơn nước
        HDNuoc hdNuoc = new HDNuoc();
        hdNuoc.setMaHdNuoc("HD_N" + System.currentTimeMillis()); // sinh mã tạm
        hdNuoc.setMaPt(dto.getMaPhong());
        hdNuoc.setChiSoCu(dto.getNuocCu());
        hdNuoc.setChiSoMoi(dto.getNuocMoi());
        hdNuoc.setSoM3TieuThu(dto.getNuocTieuThu());
        hdNuoc.setTongTien(dto.getTienNuoc());
        hdNuoc.setThang(dto.getThang());
        hdNuocRepository.save(hdNuoc);

        // Cập nhật tổng tiền
        /* 
         *  int tong = (dto.getTienDien() != null ? dto.getTienDien() : 0) +
                   (dto.getTienNuoc() != null ? dto.getTienNuoc() : 0);
        dto.setTongTien(tong);
        */
        int tong = tienDien + tienNuoc;
        dto.setDienTieuThu(dienTieuThu);
        dto.setTienDien(tienDien);
        dto.setNuocTieuThu(nuocTieuThu);
        dto.setTienNuoc(tienNuoc);
        dto.setTongTien(tong);

       

        return dto;
    }
}
