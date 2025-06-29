/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.Nhom2.Room_management_project.entity.Khu;

/**
 *
 * @author ASUS
 */
public interface  KhuRepository extends JpaRepository<Khu, String> {
    List<Khu> findByTenKhu(String tenKhu);
}
