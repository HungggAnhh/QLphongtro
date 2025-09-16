package com.Nhom2.Room_management_project.repository;

import com.Nhom2.Room_management_project.entity.BaiDang;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface BaiDangRepository extends JpaRepository<BaiDang, Integer> {}
