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
import com.Nhom2.Room_management_project.repository.HinhAnhBaiDangRepository;

@Service
public class BaiDangService {

    private final BaiDangRepository baiDangRepo;
    private final HinhAnhBaiDangRepository anhRepo;
    private final BaiDangMapper mapper;

    // @Value("${app.upload-dir:uploads}")
    // private String uploadDir;
    @Value("${upload.folder}")
    private String uploadDir;


    public BaiDangService(BaiDangRepository baiDangRepo,
                          HinhAnhBaiDangRepository anhRepo,
                          BaiDangMapper mapper) {
        this.baiDangRepo = baiDangRepo;        // ✅ đúng repo
        this.anhRepo = anhRepo;                // ✅ đúng repo
        this.mapper = mapper;
    }

    // Tạo bài đăng + upload ảnh (nếu có)
    @Transactional
    public BaiDang createBaiDang(BaiDangDTO dto, List<MultipartFile> files) throws IOException {
        BaiDang saved = baiDangRepo.save(mapper.toEntity(dto));

        if (files != null && !files.isEmpty()) {
            // Files.createDirectories(Path.of(uploadDir));
            Files.createDirectories(Paths.get(uploadDir));
            List<HinhAnhBaiDang> imgs = new ArrayList<>();           // ✅ đúng kiểu list

            for (MultipartFile mf : files) {
                if (mf == null || mf.isEmpty()) continue;

                String original = Path.of(mf.getOriginalFilename()).getFileName().toString();
                String clean = original.replaceAll("\\s+", "_");
                String fileName = System.currentTimeMillis() + "_" + clean;

                Path dest = Path.of(uploadDir).resolve(fileName).normalize();
                mf.transferTo(dest.toFile());

                HinhAnhBaiDang ha = new HinhAnhBaiDang();            // ✅ đúng kiểu object
                ha.setTenFileAnh(fileName);
                ha.setBaiDang(saved);
                imgs.add(ha);
            }

            anhRepo.saveAll(imgs);                                   // ✅ repo ảnh nhận List<HinhAnhBaiDang>
            saved.setHinhAnhs(imgs);                                 // cập nhật quan hệ để FE thấy ảnh ngay
        }
        return saved;
    }

    // Controller đang gọi hàm này và kỳ vọng trả về BaiDang (không phải Optional)
    @Transactional(readOnly = true)
    public BaiDang getById(Integer id) {
        return baiDangRepo.findById(id).orElse(null);                // ✅ trả BaiDang
    }

    @Transactional(readOnly = true)
    public List<BaiDang> getAll() {
        return baiDangRepo.findAll();
    }

    // Xoá bài đăng + (tuỳ chọn) xoá file ảnh trên đĩa
    @Transactional
    public boolean deleteBaiDang(Integer id) {
        BaiDang bd = baiDangRepo.findById(id).orElse(null);
        if (bd == null) return false;

        // Xoá file ảnh trên đĩa (không throw)
        for (HinhAnhBaiDang img : new ArrayList<>(bd.getHinhAnhs())) {  // ✅ lặp đúng kiểu
            String fn = img.getTenFileAnh();
            if (fn != null && !fn.trim().isEmpty()) {
                try { Files.deleteIfExists(Path.of(uploadDir).resolve(fn).normalize()); }
                catch (Exception ignore) {}
            }
        }

        baiDangRepo.delete(bd);  // DB/Entity cascade sẽ xoá sạch bản ghi ảnh
        return true;
    }
}
