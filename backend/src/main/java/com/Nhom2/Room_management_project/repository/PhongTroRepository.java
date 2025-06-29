/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Interface.java to edit this template
 */

package com.Nhom2.Room_management_project.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.Nhom2.Room_management_project.entity.PhongTro;

/**
 *
 * @author ASUS
 */
@Repository
public interface PhongTroRepository extends JpaRepository<PhongTro, String> {
    
    // Optional<PhongTro> findByTenPhong(String tenPhong);
    List<PhongTro> findByKhu_MaKhu(String maKhu); //tim theo khu
    
    // Optional<PhongTro> findByMaPT(String maPT);
    List<PhongTro> findByTrangThaiThue(boolean trangThaiThue);  
    
    List<PhongTro> findBySlToiDaGreaterThanEqual(int slToiDa);
    
    @Query("SELECT pt FROM PhongTro pt WHERE pt.trangThaiThue = true AND pt.khu.maKhu = ?1")
    List<PhongTro> findActiveRoomsByKhuMaKhu(String maKhu);


}
