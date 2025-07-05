package com.Nhom2.Room_management_project.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.Nhom2.Room_management_project.entity.DichVuPhong;
import com.Nhom2.Room_management_project.entity.DichVuPhongKey;

@Repository
public interface DichVuPhongRepository extends JpaRepository<DichVuPhong, DichVuPhongKey> {
    List<DichVuPhong> findByPhongTro_MaPt(String maPt);

}
