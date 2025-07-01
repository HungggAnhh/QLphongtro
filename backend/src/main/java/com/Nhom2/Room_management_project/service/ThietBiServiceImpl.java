/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.service;


import com.Nhom2.Room_management_project.dto.ThietBiDTO;
import com.Nhom2.Room_management_project.entity.ThietBi;
import com.Nhom2.Room_management_project.mapper.ThietBiMapper;
import com.Nhom2.Room_management_project.repository.ThietBiRepository;
import com.Nhom2.Room_management_project.service.ThietBiService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;
/**
 *
 * @author ASUS
 */
@Service
public class ThietBiServiceImpl implements ThietBiService {

    @Autowired
    private ThietBiRepository thietBiRepository;

    @Override
    public List<ThietBiDTO> getAll() {
        List<ThietBi> list = thietBiRepository.findAll();
        return list.stream()
                .map(ThietBiMapper::toDTO).collect(Collectors.toList());
    }

    @Override
    public ThietBiDTO getById(String maTb) {
        ThietBi thietBi = thietBiRepository.findById(maTb)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy thiết bị có mã: " + maTb));
        return ThietBiMapper.toDTO(thietBi);
    }

    @Override
    public ThietBiDTO create(ThietBiDTO dto) {
        ThietBi entity = ThietBiMapper.toEntity(dto);
        thietBiRepository.save(entity);
        return ThietBiMapper.toDTO(entity);
    }

    @Override
    public ThietBiDTO update(String maTb, ThietBiDTO dto) {
        ThietBi existing = thietBiRepository.findById(maTb)
                .orElseThrow(() -> new RuntimeException("không tìm thấy thiết bị để cập nhật"));
        existing.setTenTb(dto.getTenTb());
        existing.setSoLuong(dto.getSoLuong());
        existing.setTinhTrang(dto.getTinhTrang());
        existing.setNgayMua(dto.getNgayMua());
        existing.setGia(dto.getGia());

        thietBiRepository.save(existing);
        return ThietBiMapper.toDTO(existing);
    }

    @Override
    public void delete(String maTb) {
        thietBiRepository.deleteById(maTb);
    }
}
