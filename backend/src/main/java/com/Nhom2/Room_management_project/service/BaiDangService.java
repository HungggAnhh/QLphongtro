// src/main/java/com/Nhom2/Room_management_project/service/BaiDangService.java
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
import com.Nhom2.Room_management_project.entity.HinhAnh;
import com.Nhom2.Room_management_project.mapper.BaiDangMapper;
import com.Nhom2.Room_management_project.repository.BaiDangRepository;
import com.Nhom2.Room_management_project.repository.HinhAnhRepository;

@Service
public class BaiDangService {

  private final BaiDangRepository baiDangRepository;
  private final HinhAnhRepository hinhAnhRepository;
  private final BaiDangMapper mapper;

  @Value("${app.upload-dir:uploads}")
  private String uploadDir;

  public BaiDangService(BaiDangRepository bRepo,
                        HinhAnhRepository imgRepo,
                        BaiDangMapper mapper) {
    this.baiDangRepository = bRepo;
    this.hinhAnhRepository = imgRepo;
    this.mapper = mapper;
  }

  public BaiDang createBaiDang(BaiDangDTO dto, List<MultipartFile> files) throws IOException {
    BaiDang saved = baiDangRepository.save(mapper.toEntity(dto));

    if (files != null && !files.isEmpty()) {
      Files.createDirectories(Paths.get(uploadDir));
      List<HinhAnh> imgs = new ArrayList<>();

      for (MultipartFile mf : files) {
        if (mf.isEmpty()) continue;
        String clean = Paths.get(mf.getOriginalFilename()).getFileName().toString().replaceAll("\\s+", "_");
        String fileName = System.currentTimeMillis() + "_" + clean;
        Path dest = Paths.get(uploadDir).resolve(fileName);
        mf.transferTo(dest.toFile());

        HinhAnh ha = new HinhAnh();
        ha.setTenFileAnh(fileName);
        ha.setBaiDang(saved);
        imgs.add(ha);
      }

      hinhAnhRepository.saveAll(imgs);
      saved.setHinhAnhs(imgs); // để trả JSON có ảnh
    }

    return saved;
  }

  public List<BaiDang> getAll() { return baiDangRepository.findAll(); }
  public BaiDang getById(Integer id) { return baiDangRepository.findById(id).orElse(null); }

  @Transactional
  public void deleteBaiDang(Integer id) {
    BaiDang b = baiDangRepository.findById(id)
        .orElseThrow(() -> new IllegalArgumentException("Bài đăng không tồn tại: " + id));

    // Xoá file vật lý trước (nếu có)
    if (b.getHinhAnhs() != null) {
      for (HinhAnh img : b.getHinhAnhs()) {
        String f = img.getTenFileAnh();
        if (f != null && !f.isBlank()) {
          try { Files.deleteIfExists(Paths.get(uploadDir).resolve(f).normalize()); }
          catch (Exception ignored) {}
        }
      }
    }

    // orphanRemoval=true sẽ tự xoá HinhAnh con khi xoá BaiDang
    baiDangRepository.delete(b);
  }
}
