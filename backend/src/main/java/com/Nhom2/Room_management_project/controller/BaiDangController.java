/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.Nhom2.Room_management_project.dto.BaiDangRequest;
import com.Nhom2.Room_management_project.entity.BaiDang;
import com.Nhom2.Room_management_project.service.BaiDangService;

/**
 *
 * @author ASUS
 */
@RestController
@RequestMapping("/api/bai-dang")
public class BaiDangController {

    @Autowired
    private BaiDangService baiDangService;

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<BaiDang> themBaiDang(
        @RequestPart("data") BaiDangRequest request,
        @RequestPart("files") MultipartFile[] files
    ) {
        try {
            BaiDang baiDang = baiDangService.taoBaiDang(request, files);
            return ResponseEntity.ok(baiDang);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }
}