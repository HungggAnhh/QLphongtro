/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.Nhom2.Room_management_project.dto.PhongTroDTO;
import com.Nhom2.Room_management_project.entity.Khu;
import com.Nhom2.Room_management_project.entity.PhongTro;
import com.Nhom2.Room_management_project.mapper.PhongTroMapper;
import com.Nhom2.Room_management_project.repository.KhuRepository;
import com.Nhom2.Room_management_project.repository.PhongTroRepository;

import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author ASUS
 */
@Service
public class PhongTroServiceImpl implements PhongTroService {

    // Implement methods from PhongTroService interface
    // For example:
    // @Override
    // public List<PhongTroDTO> getAll() {
    //     // Logic to retrieve all PhongTro entities
    // }

    // Other methods would follow the same pattern
    @Autowired
    private PhongTroRepository repo;
    @Autowired
    private KhuRepository khuRepo;

    @Override
    @Transactional(readOnly = true)
    public List<PhongTroDTO> getAll() {
        return repo.findAll().stream()
                .map(PhongTroMapper::toDTO)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public PhongTroDTO getById(String maPT) {
        PhongTro entity = repo.findById(maPT)
                .orElseThrow(() -> new RuntimeException("Phòng trọ với mã " + maPT + " không tồn tại"));
        return PhongTroMapper.toDTO(entity);
    }

    @Override
    @Transactional
    public PhongTroDTO create(PhongTroDTO dto) {
        if (dto == null || dto.getMaKhu() == null || dto.getMaKhu().isEmpty()) {
            throw new IllegalArgumentException("Dữ liệu không hợp lệ: maKhu không được rỗng");
        }
        Khu khu = khuRepo.findById(dto.getMaKhu())
                .orElseThrow(() -> new RuntimeException("Khu với mã " + dto.getMaKhu() + " không tồn tại"));
        PhongTro entity = PhongTroMapper.toEntity(dto, khu);
        return PhongTroMapper.toDTO(repo.save(entity));
    }

    @Override
    @Transactional
    public PhongTroDTO update(String maPT, PhongTroDTO dto) {
        if (dto == null || maPT == null || maPT.isEmpty()) {
            throw new IllegalArgumentException("Dữ liệu không hợp lệ: maPT hoặc dto không được rỗng");
        }
        PhongTro existingEntity = repo.findById(maPT)
                .orElseThrow(() -> new RuntimeException("Phòng trọ với mã " + maPT + " không tồn tại"));
        if (!existingEntity.getMaPT().equals(maPT)) {
            throw new IllegalArgumentException("Mã phòng trọ không khớp");
        }
        Khu khu = khuRepo.findById(dto.getMaKhu())
                .orElseThrow(() -> new RuntimeException("Khu với mã " + dto.getMaKhu() + " không tồn tại"));
        PhongTro updatedEntity = PhongTroMapper.toEntity(dto, khu);
        updatedEntity.setMaPT(maPT); // Giữ nguyên mã phòng trọ
        return PhongTroMapper.toDTO(repo.save(updatedEntity));
    }

    @Override
    @Transactional
    public void delete(String maPT) {
        if (maPT == null || maPT.isEmpty()) {
            throw new IllegalArgumentException("Mã phòng trọ không được rỗng");
        }
        PhongTro entity = repo.findById(maPT)
                .orElseThrow(() -> new RuntimeException("Phòng trọ với mã " + maPT + " không tồn tại"));
        repo.delete(entity);
    }
    

}
