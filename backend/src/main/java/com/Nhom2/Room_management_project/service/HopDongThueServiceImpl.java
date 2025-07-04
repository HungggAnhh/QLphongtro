/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.Nhom2.Room_management_project.dto.HopDongThueDTO;
import com.Nhom2.Room_management_project.entity.HopDongThue;
import com.Nhom2.Room_management_project.mapper.HopDongThueMapper;
import com.Nhom2.Room_management_project.repository.HopDongThueRepository;

@Service
public class HopDongThueServiceImpl implements HopDongThueService {

    @Autowired
    private HopDongThueRepository repository;

    @Override
    public List<HopDongThueDTO> getAll() {
        return repository.findAll()
                .stream()
                .map(HopDongThueMapper::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    public HopDongThueDTO getById(String maHdt) {
        HopDongThue entity = repository.findById(maHdt)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy hợp đồng có mã: " + maHdt));
        return HopDongThueMapper.toDTO(entity);
    }

    @Override
    public HopDongThueDTO create(HopDongThueDTO dto) {
        HopDongThue entity = HopDongThueMapper.toEntity(dto);
        repository.save(entity);
        return HopDongThueMapper.toDTO(entity);
    }

    @Override
    public HopDongThueDTO update(String maHdt, HopDongThueDTO dto) {
        HopDongThue existing = repository.findById(maHdt)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy hợp đồng để cập nhật"));

        existing.setMaKt(dto.getMaKt());
        existing.setNgayLap(dto.getNgayLap());
        existing.setTrangThai(dto.getTrangThai());
        existing.setTienCoc(dto.getTienCoc());
        existing.setDaTraCoc(dto.getDaTraCoc());

        repository.save(existing);
        return HopDongThueMapper.toDTO(existing);
    }

    @Override
    public void delete(String maHdt) {
        repository.deleteById(maHdt);
    }
}