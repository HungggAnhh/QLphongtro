/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.Nhom2.Room_management_project.dto.HDNuocDTO;
import com.Nhom2.Room_management_project.entity.HDNuoc;
import com.Nhom2.Room_management_project.mapper.HDNuocMapper;
import com.Nhom2.Room_management_project.repository.HDNuocRepository;

@Service
public class HDNuocServiceImpl implements HDNuocService {

    @Autowired
    private HDNuocRepository repository;

    @Override
    public List<HDNuocDTO> getAll() {
        return repository.findAll().stream()
                .map(HDNuocMapper::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    public HDNuocDTO getById(String maHdNuoc) {
        HDNuoc entity = repository.findById(maHdNuoc)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy hóa đơn nước với mã: " + maHdNuoc));
        return HDNuocMapper.toDTO(entity);
    }

    @Override
    public HDNuocDTO create(HDNuocDTO dto) {
        HDNuoc entity = HDNuocMapper.toEntity(dto);
        repository.save(entity);
        return HDNuocMapper.toDTO(entity);
    }

    @Override
    public HDNuocDTO update(String maHdNuoc, HDNuocDTO dto) {
        HDNuoc existing = repository.findById(maHdNuoc)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy hóa đơn nước để cập nhật."));

        existing.setMaPt(dto.getMaPt());
        existing.setChiSoCu(dto.getChiSoCu());
        existing.setChiSoMoi(dto.getChiSoMoi());
        existing.setSoM3TieuThu(dto.getSoM3TieuThu());
        existing.setTongTien(dto.getTongTien());

        repository.save(existing);
        return HDNuocMapper.toDTO(existing);
    }

    @Override
    public void delete(String maHdNuoc) {
        repository.deleteById(maHdNuoc);
    }
}