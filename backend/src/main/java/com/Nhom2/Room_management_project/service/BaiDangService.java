package com.Nhom2.Room_management_project.service;

import com.Nhom2.Room_management_project.dto.BaiDangDTO;
import com.Nhom2.Room_management_project.entity.BaiDang;
import com.Nhom2.Room_management_project.entity.HinhAnh;
import com.Nhom2.Room_management_project.repository.BaiDangRepository;
import com.Nhom2.Room_management_project.repository.HinhAnhRepository;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.*;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
public class BaiDangService {

    private final BaiDangRepository baiDangRepository;
    private final HinhAnhRepository hinhAnhRepository;

    private final String UPLOAD_DIR = "uploads/";

    public BaiDangService(BaiDangRepository baiDangRepository, HinhAnhRepository hinhAnhRepository) {
        this.baiDangRepository = baiDangRepository;
        this.hinhAnhRepository = hinhAnhRepository;
    }

    public BaiDang createBaiDang(BaiDangDTO dto, List<MultipartFile> files) throws IOException {
        BaiDang baiDang = new BaiDang();
        baiDang.setTenPhong(dto.getTenPhong());
        baiDang.setDiaChi(dto.getDiaChi());
        baiDang.setGiaTien(dto.getGiaTien());
        baiDang.setKichThuoc(dto.getKichThuoc());
        baiDang.setMoTa(dto.getMoTa());
        baiDang.setSoDienThoai(dto.getSoDienThoai());
        baiDang.setEmail(dto.getEmail());
        baiDang.setNgayDang(LocalDateTime.now());

        BaiDang saved = baiDangRepository.save(baiDang);

        // Xử lý upload file
        if (files != null && !files.isEmpty()) {
            Files.createDirectories(Paths.get(UPLOAD_DIR));

            List<HinhAnh> hinhAnhs = new ArrayList<>();
            for (MultipartFile file : files) {
                String contentType = file.getContentType();

                // Chỉ cho phép các loại file hợp lệ
                if (contentType != null &&
                        (contentType.startsWith("image/") ||
                         contentType.equals("application/pdf") ||
                         contentType.equals("application/msword") ||
                         contentType.equals("application/vnd.openxmlformats-officedocument.wordprocessingml.document"))) {

                    String fileName = System.currentTimeMillis() + "_" + file.getOriginalFilename();
                    Path filePath = Paths.get(UPLOAD_DIR, fileName);

                    Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);

                    HinhAnh hinhAnh = new HinhAnh();
                    hinhAnh.setTenFileAnh(fileName);
                    hinhAnh.setBaiDang(saved);
                    hinhAnhs.add(hinhAnh);
                }
            }
            hinhAnhRepository.saveAll(hinhAnhs);
            saved.setHinhAnhs(hinhAnhs);
        }

        return saved;
    }

    public List<BaiDang> getAll() {
return baiDangRepository.findAll();
    }
}
