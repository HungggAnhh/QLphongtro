/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.service;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.Nhom2.Room_management_project.dto.ThietBiPhongDTO;
import com.Nhom2.Room_management_project.entity.ThietBiPhong;
import com.Nhom2.Room_management_project.entity.ThietBiPhongKey;
import com.Nhom2.Room_management_project.mapper.ThietBiPhongMapper;
import com.Nhom2.Room_management_project.repository.ThietBiPhongRepository;

@Service
public class ThietBiPhongServiceImpl implements ThietBiPhongService {

    @Autowired
    private ThietBiPhongRepository repository;

    @Override
    public List<ThietBiPhongDTO> getAll() {
        return repository.findAll().stream()
                .map(ThietBiPhongMapper::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    public ThietBiPhongDTO getById(String maTb, String maPt) {
        ThietBiPhongKey key = new ThietBiPhongKey(maTb, maPt);
        ThietBiPhong entity = repository.findById(key)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy thiết bị phòng với khóa đã cho."));
        return ThietBiPhongMapper.toDTO(entity);
    }

    @Override
    public ThietBiPhongDTO create(ThietBiPhongDTO dto) {
        ThietBiPhong entity = ThietBiPhongMapper.toEntity(dto);
        repository.save(entity);
        return ThietBiPhongMapper.toDTO(entity);
    }

    @Override
    public ThietBiPhongDTO update(String maTb, String maPt, ThietBiPhongDTO dto) {
        ThietBiPhongKey key = new ThietBiPhongKey(maTb, maPt);
        ThietBiPhong entity = repository.findById(key)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy bản ghi để cập nhật."));

        entity.setNgayCap(dto.getNgayCap());
        entity.setSoLuong(dto.getSoLuong());
        entity.setTinhTrang(dto.getTinhTrang());

        repository.save(entity);
        return ThietBiPhongMapper.toDTO(entity);
    }

    @Override
    public void delete(String maTb, String maPt) {
        ThietBiPhongKey key = new ThietBiPhongKey(maTb, maPt);
        repository.deleteById(key);
    }
}