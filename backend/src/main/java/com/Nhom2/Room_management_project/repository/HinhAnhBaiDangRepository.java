/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Interface.java to edit this template
 */

package com.Nhom2.Room_management_project.repository;

import com.Nhom2.Room_management_project.entity.HinhAnhBaiDang;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Repository
public interface HinhAnhBaiDangRepository extends JpaRepository<HinhAnhBaiDang, Integer> {

    // Lấy danh sách ảnh theo id bài đăng
    List<HinhAnhBaiDang> findByBaiDangId(Integer baiDangId);

    // Xoá tất cả ảnh theo id bài đăng (dùng khi cần chủ động dọn FK)
    @Modifying
    @Transactional
    @Query("DELETE FROM HinhAnhBaiDang h WHERE h.baiDang.id = :baiDangId")
    void deleteByBaiDangId(@Param("baiDangId") Integer baiDangId);
}
