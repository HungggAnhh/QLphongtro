/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.service;


import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.Nhom2.Room_management_project.dto.ThongTinThanhToanDTO;
import com.Nhom2.Room_management_project.entity.ThongTinThanhToan;
import com.Nhom2.Room_management_project.mapper.ThongTinThanhToanMapper;
import com.Nhom2.Room_management_project.repository.ThongTinThanhToanRepository;

@Service
public class ThongTinThanhToanServiceImpl implements ThongTinThanhToanService {

    @Autowired
    private ThongTinThanhToanRepository repository;

    @Override
    public List<ThongTinThanhToanDTO> getAll() {
        return repository.findAll()
                .stream()
                .map(ThongTinThanhToanMapper::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    public ThongTinThanhToanDTO getById(String maTt) {
        ThongTinThanhToan entity = repository.findById(maTt)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy bản ghi với mã: " + maTt));
        return ThongTinThanhToanMapper.toDTO(entity);
    }

    @Override
    public ThongTinThanhToanDTO create(ThongTinThanhToanDTO dto) {
        ThongTinThanhToan entity = ThongTinThanhToanMapper.toEntity(dto);
        repository.save(entity);
        return ThongTinThanhToanMapper.toDTO(entity);
    }

    @Override
    public ThongTinThanhToanDTO update(String maTt, ThongTinThanhToanDTO dto) {
        ThongTinThanhToan entity = repository.findById(maTt)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy bản ghi để cập nhật"));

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

        repository.save(entity);
        return ThongTinThanhToanMapper.toDTO(entity);
    }

    @Override
    public void delete(String maTt) {
        repository.deleteById(maTt);
    }
}