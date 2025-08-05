/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.Nhom2.Room_management_project.dto.TaiKhoanDTO;
import com.Nhom2.Room_management_project.entity.NguoiDung;
import com.Nhom2.Room_management_project.mapper.TaiKhoanMapper;
import com.Nhom2.Room_management_project.repository.NguoiDungRepository;

@Service
public class TaiKhoanServiceImpl implements TaiKhoanService {

    @Autowired
    private NguoiDungRepository userRepository;

    @Override
    public List<TaiKhoanDTO> getAll() {
        return userRepository.findAll()
                .stream()
                .map(TaiKhoanMapper::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    public TaiKhoanDTO create(TaiKhoanDTO dto) {
        if (userRepository.existsByTenDangNhap(dto.getTenDangNhap())) {
            throw new RuntimeException("Tên đăng nhập đã tồn tại");
        }

        // Chuyển DTO thành Entity
        NguoiDung user = TaiKhoanMapper.toEntity(dto);
        NguoiDung saved = userRepository.save(user);
        return TaiKhoanMapper.toDTO(saved);
    }

    @Override
    public TaiKhoanDTO update(String tenDangNhap, TaiKhoanDTO dto) {
        Optional<NguoiDung> optionalUser = userRepository.findByTenDangNhap(tenDangNhap);
        if (optionalUser.isEmpty()) {
            throw new RuntimeException("Không tìm thấy người dùng");
        }

        NguoiDung user = optionalUser.get();
        user.setMatKhau(dto.getMatKhau());

        // ✅ Sửa tại đây: cập nhật vai trò
        user.setVaiTro(dto.getVaiTro());

        NguoiDung updated = userRepository.save(user);
        return TaiKhoanMapper.toDTO(updated);
    }

    @Override
    public void delete(String tenDangNhap) {
        Optional<NguoiDung> optionalUser = userRepository.findByTenDangNhap(tenDangNhap);
        if (optionalUser.isPresent()) {
            userRepository.delete(optionalUser.get());
        } else {
            throw new RuntimeException("Không tìm thấy người dùng để xoá");
        }
    }
}