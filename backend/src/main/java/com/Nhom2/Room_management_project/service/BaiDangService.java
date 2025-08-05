/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.service;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.Nhom2.Room_management_project.dto.BaiDangRequest;
import com.Nhom2.Room_management_project.entity.BaiDang;
import com.Nhom2.Room_management_project.entity.HinhAnhBaiDang;
import com.Nhom2.Room_management_project.entity.NguoiDung;
import com.Nhom2.Room_management_project.entity.PhongTro;
import com.Nhom2.Room_management_project.repository.BaiDangRepository;
import com.Nhom2.Room_management_project.repository.HinhAnhBaiDangRepository;
import com.Nhom2.Room_management_project.repository.NguoiDungRepository;
import com.Nhom2.Room_management_project.repository.PhongTroRepository;



/**
 *
 * @author ASUS
 */
@Service
public class BaiDangService {

    @Autowired
    private BaiDangRepository baiDangRepository;

    @Autowired
    private PhongTroRepository phongTroRepository;

    @Autowired
    private NguoiDungRepository nguoiDungRepository;

    @Autowired
    private HinhAnhBaiDangRepository hinhAnhRepository;

    public BaiDang taoBaiDang(BaiDangRequest request, MultipartFile[] files) throws IOException {
        PhongTro phong = phongTroRepository.findById(request.getMaPt())
            .orElseThrow(() -> new RuntimeException("Không tìm thấy phòng"));

        NguoiDung nguoiDung = nguoiDungRepository.findById(request.getIdNguoiDung())
            .orElseThrow(() -> new RuntimeException("Không tìm thấy người dùng"));

        BaiDang baiDang = new BaiDang();
        baiDang.setPhongTro(phong);
        baiDang.setNguoiDung(nguoiDung);
        baiDang.setMoTa(request.getMoTa());
        baiDang.setTienNghi(request.getTienNghi());
        baiDang.setNgayDang(new Date());

        List<HinhAnhBaiDang> hinhAnhs = new ArrayList<>();

        for (MultipartFile file : files) {
            String fileName = System.currentTimeMillis() + "_" + file.getOriginalFilename();
            Path path = Paths.get("upload" + fileName);
            Files.write(path, file.getBytes());

            HinhAnhBaiDang hinh = new HinhAnhBaiDang();
            hinh.setTenFileAnh(fileName);
            hinh.setBaiDang(baiDang);
            hinhAnhs.add(hinh);
        }

        baiDang.setHinhAnhs(hinhAnhs);
        return baiDangRepository.save(baiDang);
    }
}
