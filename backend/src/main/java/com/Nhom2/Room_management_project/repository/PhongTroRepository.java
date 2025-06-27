
package com.Nhom2.Room_management_project.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.Nhom2.Room_management_project.entity.PhongTro;


@Repository
public interface PhongTroRepository extends JpaRepository<PhongTro, String> {
    // Custom query methods can be added here if needed

}
