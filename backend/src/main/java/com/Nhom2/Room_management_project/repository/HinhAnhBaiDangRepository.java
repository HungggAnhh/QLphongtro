package com.Nhom2.Room_management_project.repository;

import com.Nhom2.Room_management_project.entity.HinhAnhBaiDang;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface HinhAnhBaiDangRepository extends JpaRepository<HinhAnhBaiDang, Integer> {
    List<HinhAnhBaiDang> findByBaiDangId(Integer baiDangId);

    @Modifying
    @Query("DELETE FROM HinhAnhBaiDang h WHERE h.baiDang.id = :baiDangId")
    void deleteByBaiDangId(@Param("baiDangId") Integer baiDangId);
}
