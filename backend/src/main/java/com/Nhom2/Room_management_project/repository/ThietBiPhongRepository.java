/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Interface.java to edit this template
 */

package com.Nhom2.Room_management_project.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.Nhom2.Room_management_project.entity.ThietBiPhong;
import com.Nhom2.Room_management_project.entity.ThietBiPhongKey;

@Repository
public interface ThietBiPhongRepository extends JpaRepository<ThietBiPhong, ThietBiPhongKey> {
    List<ThietBiPhong> findById_MaPt(String maPt);

    
}