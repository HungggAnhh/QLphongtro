/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Interface.java to edit this template
 */

package com.Nhom2.Room_management_project.repository;

import com.Nhom2.Room_management_project.entity.DichVu;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Repository cho bảng dich_vu
 * Cung cấp các phương thức CRUD tự động thông qua JPA
 */
@Repository
public interface DichVuRepository extends JpaRepository<DichVu, String> {

    // Có thể thêm các hàm query tuỳ chỉnh nếu cần, ví dụ:
    // List<DichVu> findByTenDvContaining(String keyword);
}