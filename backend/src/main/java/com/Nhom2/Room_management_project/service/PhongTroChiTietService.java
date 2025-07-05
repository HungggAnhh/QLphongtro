/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.Nhom2.Room_management_project.dto.DichVuPhongDTO;
import com.Nhom2.Room_management_project.dto.KhachTroDTO;
import com.Nhom2.Room_management_project.dto.PhongTroChiTietDTO;
import com.Nhom2.Room_management_project.dto.ThietBiPhongDTO;
import com.Nhom2.Room_management_project.mapper.DichVuPhongMapper;
import com.Nhom2.Room_management_project.mapper.KhachTroMapper;
import com.Nhom2.Room_management_project.mapper.ThietBiPhongMapper;
import com.Nhom2.Room_management_project.repository.DichVuPhongRepository;
import com.Nhom2.Room_management_project.repository.KhachTroRepository;
import com.Nhom2.Room_management_project.repository.ThietBiPhongRepository;

/**
 *
 * @author ASUS
 */
@Service
public class PhongTroChiTietService {

    @Autowired private KhachTroRepository khachTroRepo;
    @Autowired private ThietBiPhongRepository tbPhongRepo;
    @Autowired private DichVuPhongRepository dvPhongRepo;

    public PhongTroChiTietDTO getChiTietPhong(String maPt) {
        List<KhachTroDTO> khachList = khachTroRepo.findByMaPt(maPt)
            .stream().map(KhachTroMapper::toDTO).toList();

        List<ThietBiPhongDTO> tbList = tbPhongRepo.findById_MaPt(maPt)
            .stream().map(ThietBiPhongMapper::toDTO).toList();

        List<DichVuPhongDTO> dvList = dvPhongRepo.findByPhongTro_MaPt(maPt)
            .stream().map(DichVuPhongMapper::toDTO).toList();

        return new PhongTroChiTietDTO(khachList, tbList, dvList);
    }
}