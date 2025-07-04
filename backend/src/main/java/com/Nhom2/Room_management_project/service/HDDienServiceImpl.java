/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.service;


import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.Nhom2.Room_management_project.dto.HDDienDTO;
import com.Nhom2.Room_management_project.entity.HDDien;
import com.Nhom2.Room_management_project.mapper.HDDienMapper;
import com.Nhom2.Room_management_project.repository.HDDienRepository;

@Service
public class HDDienServiceImpl implements HDDienService {

    @Autowired
    private HDDienRepository repository;

    @Override
    public List<HDDienDTO> getAll() {
        return repository.findAll().stream()
                .map(HDDienMapper::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    public HDDienDTO getById(String maHdDien) {
        HDDien entity = repository.findById(maHdDien)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy hóa đơn điện với mã: " + maHdDien));
        return HDDienMapper.toDTO(entity);
    }

    @Override
    public HDDienDTO create(HDDienDTO dto) {
        HDDien entity = HDDienMapper.toEntity(dto);
        repository.save(entity);
        return HDDienMapper.toDTO(entity);
    }

    @Override
    public HDDienDTO update(String maHdDien, HDDienDTO dto) {
        HDDien existing = repository.findById(maHdDien)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy hóa đơn điện để cập nhật."));

        existing.setMaPt(dto.getMaPt());
        existing.setChiSoCu(dto.getChiSoCu());
        existing.setChiSoMoi(dto.getChiSoMoi());
        existing.setSoKWTieuThu(dto.getSoKWTieuThu());
        existing.setTongTien(dto.getTongTien());

        repository.save(existing);
        return HDDienMapper.toDTO(existing);
    }

    @Override
    public void delete(String maHdDien) {
        repository.deleteById(maHdDien);
    }
}