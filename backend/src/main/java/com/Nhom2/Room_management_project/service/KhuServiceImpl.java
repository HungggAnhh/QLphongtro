/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Interface.java to edit this template
 */

package com.Nhom2.Room_management_project.service;
import com.Nhom2.Room_management_project.dto.KhuDTO;
import com.Nhom2.Room_management_project.entity.Khu;
import com.Nhom2.Room_management_project.mapper.KhuMapper;
import com.Nhom2.Room_management_project.repository.KhuRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class KhuServiceImpl implements KhuService {

    @Autowired
    private KhuRepository khuRepository;

    @Override
    public List<KhuDTO> getAll() {
        List<Khu> list = khuRepository.findAll();
        return list.stream()
                .map(KhuMapper::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    public KhuDTO getById(String maKhu) {
        Khu khu = khuRepository.findById(maKhu)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy khu có mã: " + maKhu));
        return KhuMapper.toDTO(khu);
    }

    @Override
    public KhuDTO create(KhuDTO dto) {
        Khu khu = KhuMapper.toEntity(dto);
        khuRepository.save(khu);
        return KhuMapper.toDTO(khu);
    }

    @Override
    public KhuDTO update(String maKhu, KhuDTO dto) {
        Khu existing = khuRepository.findById(maKhu)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy khu để cập nhật"));

        existing.setTenKhu(dto.getTenKhu());
        existing.setGiaTien(dto.getGiaTien());

        khuRepository.save(existing);
        return KhuMapper.toDTO(existing);
    }

    @Override
    public void delete(String maKhu) {
        khuRepository.deleteById(maKhu);
    }
}