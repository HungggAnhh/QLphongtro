/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.mapper;

import java.time.LocalDate;

import com.Nhom2.Room_management_project.dto.BaiDangDTO;
import com.Nhom2.Room_management_project.entity.BaiDang;

/**
 *
 * @author ASUS
 */
public class BaiDangMapper {
 public static BaiDang toEntity(BaiDangDTO dto) {
        BaiDang entity = new BaiDang();
        entity.setTenPhong(dto.getTenPhong());
        entity.setDiaChi(dto.getDiaChi());
        entity.setKichThuoc(dto.getKichThuoc());
        entity.setLoaiPhong(dto.getLoaiPhong());
        entity.setWcRieng(dto.isWcRieng());
        entity.setMoTa(dto.getMoTa());
        entity.setTienNghi(dto.getTienNghi());
        entity.setGiaTien(dto.getGiaTien());
        entity.setTenNguoiDang(dto.getTenNguoiDang());
        entity.setSoDienThoai(dto.getSoDienThoai());
        entity.setEmail(dto.getEmail());
        entity.setTrangThai(dto.getTrangThai());
        entity.setNgayDang(LocalDate.now());
        return entity;
    }
}
