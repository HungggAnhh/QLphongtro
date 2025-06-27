package com.Nhom2.Room_management_project.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.Nhom2.Room_management_project.entity.User;

public interface UserRepository extends JpaRepository<User, Integer> {
    Optional<User> findByTenDangNhap(String tenDangNhap);
    
}
