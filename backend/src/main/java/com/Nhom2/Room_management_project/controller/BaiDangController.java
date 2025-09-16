package com.Nhom2.Room_management_project.controller;

import java.io.IOException;
import java.text.NumberFormat;
import java.time.LocalDate;
import java.util.Arrays;
import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import com.Nhom2.Room_management_project.dto.BaiDangDTO;
import com.Nhom2.Room_management_project.entity.BaiDang;
import com.Nhom2.Room_management_project.entity.HinhAnhBaiDang;
import com.Nhom2.Room_management_project.service.BaiDangService;
import com.fasterxml.jackson.databind.ObjectMapper;

import jakarta.servlet.http.HttpServletRequest;

@RestController
@RequestMapping("/api/bai-dang")
@CrossOrigin("*")
public class BaiDangController {

    private final BaiDangService service;
    private final ObjectMapper objectMapper;

    public BaiDangController(BaiDangService service, ObjectMapper objectMapper) {
        this.service = service;
        this.objectMapper = objectMapper;
    }

    // ---------- CREATE ----------
    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<?> createBaiDang(
            @RequestPart("data") String data,
            @RequestPart(value = "files", required = false) List<MultipartFile> files,
            HttpServletRequest request
    ) throws IOException {
        BaiDangDTO dto = objectMapper.readValue(data, BaiDangDTO.class);
        BaiDang saved = service.createBaiDang(dto, files);
        return ResponseEntity.ok(buildCardResponse(saved, request));
    }

    // ---------- LIST ----------
    @GetMapping
    public ResponseEntity<?> getAll(HttpServletRequest request) {
        List<Map<String, Object>> result = service.getAll().stream()
                .map(b -> buildCardResponse(b, request))
                .collect(Collectors.toList());
        return ResponseEntity.ok(result);
    }

    // alias FE cũ
    @GetMapping("/all-product")
    public ResponseEntity<?> getAllProductForFrontend(HttpServletRequest request) {
        return getAll(request);
    }

// ---------- DETAIL ----------
@GetMapping("/{id}")
public ResponseEntity<?> getDetail(@PathVariable Integer id, HttpServletRequest request) {
    BaiDang b = service.getById(id);      // ✅ hàm service trả BaiDang (không Optional)
    if (b == null) {
        throw new RuntimeException("Không tìm thấy bài đăng");
    }
    return ResponseEntity.ok(buildCardResponse(b, request));
}

    // ---------- DELETE ----------
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Integer id) {
        service.deleteBaiDang(id);
        return ResponseEntity.noContent().build();
    }

    // ======================================================
    // Helpers: build DTO cho FE
    // ======================================================
    private Map<String, Object> buildCardResponse(BaiDang b, HttpServletRequest request) {
        Map<String, Object> map = new LinkedHashMap<>();

        map.put("id", String.valueOf(b.getId()));
        map.put("title", nullSafe(b.getTenPhong()));
        map.put("location", nullSafe(b.getDiaChi()));
        map.put("description", nullSafe(b.getMoTa()));

        String kichThuoc = nullSafe(b.getKichThuoc());
        map.put("area", kichThuoc.isEmpty() ? "" : kichThuoc + "m²");

        map.put("price", formatVND(b.getGiaTien()) + "/tháng");
        map.put("rating", 4.5);

        List<String> imageUrls = buildImageUrls(b, request);
        map.put("thumbnail", imageUrls.isEmpty() ? defaultImageUrl(request) : imageUrls.get(0));
        map.put("images", imageUrls);

        List<String> amenities = Optional.ofNullable(b.getTienNghi())
                .map(s -> Arrays.stream(s.split(","))
                        .map(String::trim)
                        .filter(x -> !x.isEmpty())
                        .distinct()
                        .collect(Collectors.toList()))
                .orElse(Collections.emptyList());
        map.put("amenities", amenities);

        Map<String, String> contact = new LinkedHashMap<>();
        String owner = firstNonEmpty(b.getTenNguoiLienHe(), b.getTenNguoiDang());
        contact.put("owner", owner);
        contact.put("phone", nullSafe(b.getSoDienThoai()));
        contact.put("email", nullSafe(b.getEmail()));
        contact.put("createdAt", Optional.ofNullable(b.getNgayDang())
                .map(LocalDate::toString).orElse(""));
        map.put("contact", contact);

        return map;
    }

    private List<String> buildImageUrls(BaiDang b, HttpServletRequest request) {
        String base = ServletUriComponentsBuilder.fromRequestUri(request)
                .replacePath(null).build().toUriString();
        return Optional.ofNullable(b.getHinhAnhs())
                .orElse(Collections.emptyList())
                .stream()
                .map(img -> {
                    String fn = img.getTenFileAnh();
                    return (fn == null || fn.trim().isEmpty())
                            ? defaultImageUrl(request)
                            : base + "/uploads/" + fn;
                })
                .collect(Collectors.toList());
    }

    private String defaultImageUrl(HttpServletRequest request) {
        String base = ServletUriComponentsBuilder.fromRequestUri(request)
                .replacePath(null).build().toUriString();
        return base + "/uploads/default.jpg";
    }

    private String formatVND(Integer v) {
        if (v == null) return "0đ";
        NumberFormat nf = NumberFormat.getInstance(new Locale("vi", "VN"));
        return nf.format(v) + "đ";
    }

    private String nullSafe(String s) { return (s == null) ? "" : s; }

    private String firstNonEmpty(String... vals) {
        for (String v : vals) {
            if (v != null && !v.trim().isEmpty()) return v.trim();
        }
        return "";
    }
}
