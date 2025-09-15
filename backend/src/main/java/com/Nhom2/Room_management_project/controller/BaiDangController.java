package com.Nhom2.Room_management_project.controller;

import java.io.IOException;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.Nhom2.Room_management_project.dto.BaiDangDTO;
import com.Nhom2.Room_management_project.entity.BaiDang;
import com.Nhom2.Room_management_project.service.BaiDangService;
import com.fasterxml.jackson.databind.ObjectMapper;

@RestController
@RequestMapping("/api/bai-dang")
@CrossOrigin("*")
public class BaiDangController {

    private final BaiDangService service;

    public BaiDangController(BaiDangService service) {
        this.service = service;
    }

    @PostMapping
    public BaiDang createBaiDang(
            @RequestPart("data") String data,
            @RequestPart(value = "files", required = false) List<MultipartFile> files
    ) throws IOException {
        ObjectMapper objectMapper = new ObjectMapper();
        BaiDangDTO dto = objectMapper.readValue(data, BaiDangDTO.class);

        return service.createBaiDang(dto, files);
    }

    @GetMapping
    public List<BaiDang> getAll() {
        return service.getAll();
    }

    @GetMapping("/all-product")
    public List<Map<String, Object>> getAllProductForFrontend() {
        List<BaiDang> list = service.getAll();

        return list.stream().map(b -> {
            Map<String, Object> map = new HashMap<>();
            map.put("id", String.valueOf(b.getId()));
            map.put("title", b.getTenPhong());
            map.put("location", b.getDiaChi());
            map.put("price", b.getGiaTien() + "đ/tháng");
            map.put("area", b.getKichThuoc() + "m²");
            map.put("description", b.getMoTa());
            map.put("rating", 4.5); // giá trị mặc định

            // Lấy ảnh từ bảng hình ảnh bài đăng
            List<String> imageUrls = Optional.ofNullable(b.getHinhAnhs())
                    .orElse(List.of())
                    .stream()
                    .map(img -> "http://localhost:8080/uploads/" + img.getTenFileAnh())
                    .collect(Collectors.toList());

            map.put("thumbnail", imageUrls.isEmpty() ? "/default.jpg" : imageUrls.get(0));
            map.put("images", imageUrls);

            // Amenities mặc định
            List<Map<String, String>> amenities = List.of(
                    Map.of("name", "Wifi miễn phí", "icon", "wifi"),
                    Map.of("name", "TV", "icon", "tv")
            );
            map.put("amenities", amenities);
// Contact
            Map<String, String> contact = new HashMap<>();
            contact.put("owner", "Chủ trọ"); // bạn có thể dùng tên người dùng nếu muốn
            contact.put("phone", b.getSoDienThoai());
            contact.put("email", b.getEmail());
            contact.put("createdAt", b.getNgayDang().toString());
            map.put("contact", contact);

            return map;
        }).collect(Collectors.toList());
    }
}
