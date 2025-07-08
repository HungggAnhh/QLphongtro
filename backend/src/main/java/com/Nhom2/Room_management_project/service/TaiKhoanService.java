/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Interface.java to edit this template
 */

package com.Nhom2.Room_management_project.service;

/**
 *
 * @author ASUS
 */
import java.util.List;

import com.Nhom2.Room_management_project.dto.TaiKhoanDTO;

public interface TaiKhoanService {
    List<TaiKhoanDTO> getAll();
    TaiKhoanDTO create(TaiKhoanDTO dto);
    TaiKhoanDTO update(String tenDangNhap, TaiKhoanDTO dto);
    void delete(String tenDangNhap);
}