/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.Nhom2.Room_management_project.dto.PhongTroDTO;

import com.Nhom2.Room_management_project.entity.PhongTro;

import com.Nhom2.Room_management_project.repository.KhuRepository;
import com.Nhom2.Room_management_project.repository.PhongTroRepository;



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
   private final PhongTroRepository phongTroRepository;
    private final KhuRepository khuRepository;

    @Autowired
    public PhongTroServiceImpl(PhongTroRepository phongTroRepository, KhuRepository khuRepository) {
        this.phongTroRepository = phongTroRepository;
        this.khuRepository = khuRepository;
    }

    @Override
    public List<PhongTroDTO> getAll() {
        List<PhongTro> list = phongTroRepository.findAll();
        List<PhongTroDTO> result = new ArrayList<>();
        for (PhongTro pt : list) {
            result.add(toDTO(pt));
        }
        return result;
    }

    @Override
    public PhongTroDTO getById(String maPT) {
        Optional<PhongTro> phong = phongTroRepository.findById(maPT);
        if (phong.isPresent()) {
            return toDTO(phong.get());
        }
        throw new RuntimeException("Không tìm thấy phòng có mã: " + maPT);
    }

    @Override
    public PhongTroDTO create(PhongTroDTO dto) {
        PhongTro entity = toEntity(dto);
        phongTroRepository.save(entity);
        return toDTO(entity);
    }

    @Override
    public PhongTroDTO update(String maPT, PhongTroDTO dto) {
        PhongTro entity = phongTroRepository.findById(maPT).orElseThrow(
                () -> new RuntimeException("Không tìm thấy phòng để cập nhật"));
        entity.setTenPhong(dto.getTenPhong());
        entity.setSlToiDa(dto.getSlToiDa());

        entity.setTrangThaiThue(dto.isTrangThaiThue());
        phongTroRepository.save(entity);
        return toDTO(entity);
    }

    @Override
    public void delete(String maPT) {
        phongTroRepository.deleteById(maPT);
    }

    private PhongTroDTO toDTO(PhongTro pt) {
        return new PhongTroDTO(
                pt.getMaPT(),
                pt.getKhu().getMaKhu(),
                pt.getTenPhong(),
                pt.getSlToiDa(),
                pt.isTrangThai(),
                pt.isTrangThaiThue(),
                pt.getSoLuongHienTai()
        );
    }

    private PhongTro toEntity(PhongTroDTO dto) {
        PhongTro pt = new PhongTro();
        pt.setMaPT(dto.getMaPT());
        pt.setKhu(khuRepository.findById(dto.getMaKhu()).orElseThrow(() ->
                new RuntimeException("Không tìm thấy khu")));
        pt.setTenPhong(dto.getTenPhong());
        pt.setSlToiDa(dto.getSLToiDa());
        pt.setTrangThai(dto.isTrangThaiThue());
        pt.setTrangThaiThue(dto.isTrangThaiThue());
        pt.setSoLuongHienTai(dto.getSoLuongHienTai());
        return pt;
    }
}
