/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Interface.java to edit this template
 */

package com.Nhom2.Room_management_project.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.Nhom2.Room_management_project.entity.HinhAnhBaiDang;

@Repository
public interface HinhAnhBaiDangRepository extends JpaRepository<HinhAnhBaiDang, Integer> {
}