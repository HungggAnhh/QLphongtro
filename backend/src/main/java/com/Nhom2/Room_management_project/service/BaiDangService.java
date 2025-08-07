/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.service;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.Nhom2.Room_management_project.dto.BaiDangDTO;
import com.Nhom2.Room_management_project.entity.BaiDang;
import com.Nhom2.Room_management_project.entity.HinhAnhBaiDang;
import com.Nhom2.Room_management_project.repository.BaiDangRepository;
import com.Nhom2.Room_management_project.repository.HinhAnhBaiDangRepository;

@Service
public class BaiDangService {
    

    private final BaiDangRepository baiDangRepository;
    private final HinhAnhBaiDangRepository hinhAnhRepository;

    private final String UPLOAD_DIR = System.getProperty("user.dir") + "/uploads/";
    @Value("${upload.folder}")
private String uploadFolder;


    public BaiDangService(BaiDangRepository baiDangRepository,
                          HinhAnhBaiDangRepository hinhAnhRepository) {
        this.baiDangRepository = baiDangRepository;
        this.hinhAnhRepository = hinhAnhRepository;
    }

    public BaiDang createBaiDang(BaiDangDTO dto, List<MultipartFile> files) throws IOException {
        BaiDang baiDang = new BaiDang();

        // Set dữ liệu bài đăng từ DTO
        baiDang.setTenPhong(dto.getTenPhong());
        baiDang.setLoaiPhong(dto.getLoaiPhong());
        baiDang.setGiaTien(dto.getGiaTien());
        baiDang.setMoTa(dto.getMoTa());
        baiDang.setTienNghi(dto.getTienNghi());
        baiDang.setDiaChi(dto.getDiaChi());
        baiDang.setEmail(dto.getEmail());
        baiDang.setSoDienThoai(dto.getSoDienThoai());
        baiDang.setTrangThai(dto.getTrangThai());
        baiDang.setKichThuoc(dto.getKichThuoc());
        baiDang.setWcRieng(dto.getWcRieng());
        baiDang.setNgayDang(LocalDate.now());

        // Lưu bài đăng trước để lấy id
        BaiDang saved = baiDangRepository.save(baiDang);

        // Tạo thư mục nếu chưa tồn tại
        File uploadDir = new File(uploadFolder);
if (!uploadDir.exists()) {
    uploadDir.mkdirs(); // tạo thư mục nếu chưa có
}

    for (MultipartFile file : files) {
        String fileName = System.currentTimeMillis() + "_" + file.getOriginalFilename();
        Path filePath = Paths.get(uploadFolder + File.separator + fileName);
        Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);

        HinhAnhBaiDang img = new HinhAnhBaiDang();
        img.setBaiDang(saved);              // liên kết ảnh với bài đăng đã lưu
        img.setTenFileAnh(fileName);        // lưu tên file ảnh

        hinhAnhRepository.save(img);       

    }

        return saved;
    }

    public List<BaiDang> getAll() {
        return baiDangRepository.findAll();
    }
}
