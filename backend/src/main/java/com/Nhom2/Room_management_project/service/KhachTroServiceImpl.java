/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.service;



import com.Nhom2.Room_management_project.dto.KhachTroDTO;
import com.Nhom2.Room_management_project.entity.KhachTro;
import com.Nhom2.Room_management_project.mapper.KhachTroMapper;
import com.Nhom2.Room_management_project.repository.KhachTroRepository;
import com.Nhom2.Room_management_project.service.KhachTroService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service // Spring sẽ tự động quản lý Bean này
public class KhachTroServiceImpl implements KhachTroService {

    @Autowired
    private KhachTroRepository khachTroRepository;

    @Override
    public List<KhachTroDTO> getAll() {
        List<KhachTro> list = khachTroRepository.findAll();
        return list.stream()
                .map(KhachTroMapper::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    public KhachTroDTO getById(String maKt) {
        KhachTro khachTro = khachTroRepository.findById(maKt)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy khách trọ với mã: " + maKt));
        return KhachTroMapper.toDTO(khachTro);
    }

    @Override
    public KhachTroDTO create(KhachTroDTO dto) {
        KhachTro entity = KhachTroMapper.toEntity(dto);
        khachTroRepository.save(entity);
        return KhachTroMapper.toDTO(entity);
    }

    @Override
    public KhachTroDTO update(String maKt, KhachTroDTO dto) {
        KhachTro existing = khachTroRepository.findById(maKt)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy khách trọ để cập nhật"));

        existing.setMaPt(dto.getMaPt());
        existing.setHoTen(dto.getHoTen());
        existing.setNgaySinh(dto.getNgaySinh());
        existing.setCccd(dto.getCccd());
        existing.setGioiTinh(dto.getGioiTinh());
        existing.setQueQuan(dto.getQueQuan());
        existing.setSdt(dto.getSdt());

        khachTroRepository.save(existing);
        return KhachTroMapper.toDTO(existing);
    }

    @Override
    public void delete(String maKt) {
        khachTroRepository.deleteById(maKt);
    }
}