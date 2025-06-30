/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.service;

import com.Nhom2.Room_management_project.dto.PhongTroDTO;
import com.Nhom2.Room_management_project.entity.PhongTro;
import com.Nhom2.Room_management_project.mapper.PhongTroMapper;
import com.Nhom2.Room_management_project.repository.PhongTroRepository;
import com.Nhom2.Room_management_project.service.PhongTroService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service // Đánh dấu đây là 1 bean Spring quản lý
public class PhongTroServiceImpl implements PhongTroService {

    @Autowired
    private PhongTroRepository phongTroRepository;

    @Override
    public List<PhongTroDTO> getAll() {
        List<PhongTro> entities = phongTroRepository.findAll();
        return entities.stream()
                .map(PhongTroMapper::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    public PhongTroDTO getById(String maPt) {
        PhongTro entity = phongTroRepository.findById(maPt)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy phòng trọ với mã: " + maPt));
        return PhongTroMapper.toDTO(entity);
    }

    @Override
    public PhongTroDTO create(PhongTroDTO dto) {
        PhongTro entity = PhongTroMapper.toEntity(dto);
        phongTroRepository.save(entity);
        return PhongTroMapper.toDTO(entity);
    }

    @Override
    public PhongTroDTO update(String maPt, PhongTroDTO dto) {
        PhongTro existing = phongTroRepository.findById(maPt)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy phòng trọ để cập nhật"));
        existing.setMaKhu(dto.getMaKhu());
        existing.setTenPhong(dto.getTenPhong());
        existing.setSlToiDa(dto.getSlToiDa());
        existing.setTrangThai(dto.getTrangThai());
        existing.setTrangThaiThue(dto.getTrangThaiThue());
        existing.setSoLuongHienTai(dto.getSoLuongHienTai());

        phongTroRepository.save(existing);
        return PhongTroMapper.toDTO(existing);
    }

    @Override
    public void delete(String maPt) {
        phongTroRepository.deleteById(maPt);
    }
}