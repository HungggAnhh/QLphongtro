/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.Nhom2.Room_management_project.dto.KhachTroDTO;
import com.Nhom2.Room_management_project.entity.KhachTro;
import com.Nhom2.Room_management_project.repository.KhachTroRepository;
import com.Nhom2.Room_management_project.repository.PhongTroRepository;
/**
 *
 * @author ASUS
 */
@Service
public class KhachTroServiceImpl implements KhachTroService {

    private final KhachTroRepository khachTroRepo;
    private final PhongTroRepository phongTroRepo;

    @Autowired
    public KhachTroServiceImpl(KhachTroRepository khachTroRepo, PhongTroRepository phongTroRepo) {
        this.khachTroRepo = khachTroRepo;
        this.phongTroRepo = phongTroRepo;
    }

    @Override
    public List<KhachTroDTO> getAll() {
        List<KhachTro> list = khachTroRepo.findAll();
        List<KhachTroDTO> result = new ArrayList<>();
        for (KhachTro kt : list) {
            result.add(toDTO(kt));
        }
        return result;
    }

    @Override
    public KhachTroDTO getById(String maKT) {
        return khachTroRepo.findById(maKT)
                .map(this::toDTO)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy khách trọ"));
    }

    @Override
    public List<KhachTroDTO> getByMaPhong(String maPT) {
        List<KhachTro> list = khachTroRepo.findByPhongTro_MaPT(maPT);
        List<KhachTroDTO> result = new ArrayList<>();
        for (KhachTro kt : list) {
            result.add(toDTO(kt));
        }
        return result;
    }

    @Override
    public KhachTroDTO create(KhachTroDTO dto) {
        KhachTro entity = toEntity(dto);
        khachTroRepo.save(entity);
        return toDTO(entity);
    }

    @Override
    public KhachTroDTO update(String maKT, KhachTroDTO dto) {
        KhachTro entity = khachTroRepo.findById(maKT).orElseThrow(() -> new RuntimeException("Không tìm thấy khách"));
        entity.setHoTen(dto.getHoTen());
        entity.setNgaySinh(dto.getNgaySinh());
        entity.setCccd(dto.getCccd());
        entity.setGioiTinh(dto.getGioiTinh());
        entity.setQueQuan(dto.getQueQuan());
        entity.setSdt(dto.getSdt());
        khachTroRepo.save(entity);
        return toDTO(entity);
    }

    @Override
    public void delete(String maKT) {
        khachTroRepo.deleteById(maKT);
    }

    // Mapping
    private KhachTroDTO toDTO(KhachTro entity) {
        return new KhachTroDTO(
                entity.getMaKT(),
                entity.getPhongTro().getMaPT(),
                entity.getHoTen(),
                entity.getNgaySinh(),
                entity.getCccd(),
                entity.getGioiTinh(),
                entity.getQueQuan(),
                entity.getSdt()
        );
    }

    private KhachTro toEntity(KhachTroDTO dto) {
        KhachTro kt = new KhachTro();
        kt.setMaKT(dto.getMaKT());
        kt.setPhongTro(phongTroRepo.findById(dto.getMaPT()).orElseThrow(() -> new RuntimeException("Không tìm thấy phòng")));
        kt.setHoTen(dto.getHoTen());
        kt.setNgaySinh(dto.getNgaySinh());
        kt.setCccd(dto.getCccd());
        kt.setGioiTinh(dto.getGioiTinh());
        kt.setQueQuan(dto.getQueQuan());
        kt.setSdt(dto.getSdt());
        return kt;
    }
}
