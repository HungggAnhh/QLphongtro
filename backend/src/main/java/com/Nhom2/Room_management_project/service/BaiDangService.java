package com.Nhom2.Room_management_project.service;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import com.Nhom2.Room_management_project.dto.BaiDangDTO;
import com.Nhom2.Room_management_project.entity.BaiDang;
import com.Nhom2.Room_management_project.entity.HinhAnhBaiDang;
import com.Nhom2.Room_management_project.mapper.BaiDangMapper;
import com.Nhom2.Room_management_project.repository.BaiDangRepository;
<<<<<<< HEAD
import com.Nhom2.Room_management_project.repository.HinhAnhRepository;
=======
import com.Nhom2.Room_management_project.repository.HinhAnhBaiDangRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.nio.file.*;
import java.io.IOException;
import java.util.*;
>>>>>>> 0e7ff799e9f7b4896f0b92ecb02ad18cd5fa1e81

@Service
public class BaiDangService {

    private final BaiDangRepository baiDangRepo;
    private final HinhAnhBaiDangRepository anhRepo;
    private final BaiDangMapper mapper;

    @Value("${app.upload-dir:uploads}")
    private String uploadDir;

    public BaiDangService(BaiDangRepository baiDangRepo,
                          HinhAnhBaiDangRepository anhRepo,
                          BaiDangMapper mapper) {
        this.baiDangRepo = baiDangRepo;
        this.anhRepo = anhRepo;
        this.mapper = mapper;
    }

    public BaiDang createBaiDang(BaiDangDTO dto, List<MultipartFile> files) throws IOException {
        BaiDang saved = baiDangRepo.save(mapper.toEntity(dto));

        if (files != null && !files.isEmpty()) {
            Files.createDirectories(Path.of(uploadDir));
            List<HinhAnhBaiDang> imgs = new ArrayList<>();

            for (MultipartFile mf : files) {
                if (mf.isEmpty()) continue;

                String original = Path.of(mf.getOriginalFilename()).getFileName().toString();
                String clean = original.replaceAll("\\s+", "_");
                String fileName = System.currentTimeMillis() + "_" + clean;

                Path dest = Path.of(uploadDir).resolve(fileName).normalize();
                mf.transferTo(dest.toFile());

                HinhAnhBaiDang ha = new HinhAnhBaiDang();
                ha.setTenFileAnh(fileName);
                ha.setBaiDang(saved);
                imgs.add(ha);
            }

            anhRepo.saveAll(imgs);
            saved.setHinhAnhs(imgs);
        }
        return saved;
    }

    public Optional<BaiDang> getById(int id) { return baiDangRepo.findById(id); }
    public List<BaiDang> getAll() { return baiDangRepo.findAll(); }

    @Transactional
    public boolean deleteBaiDang(int id) {
        Optional<BaiDang> opt = baiDangRepo.findById(id);
        if (opt.isEmpty()) return false;

        // xoá file ảnh trên đĩa
        List<HinhAnhBaiDang> imgs = anhRepo.findByBaiDangId(id);
        for (HinhAnhBaiDang img : imgs) {
            String fn = img.getTenFileAnh();
            if (fn != null && !fn.isBlank()) {
                try {
                    Files.deleteIfExists(Path.of(uploadDir).resolve(fn).normalize());
                } catch (Exception ignore) {}
            }
        }

        // xoá bản ghi ảnh, rồi xoá bài đăng
        anhRepo.deleteByBaiDangId(id);
        baiDangRepo.delete(opt.get());
        return true;
    }
}
