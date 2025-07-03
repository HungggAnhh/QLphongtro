package com.Nhom2.Room_management_project.service;

import java.util.List;

import com.Nhom2.Room_management_project.dto.DichVuDTO;

public interface DichVuService {

    List<DichVuDTO> getAll();

    DichVuDTO getById(String maDv);

    DichVuDTO create(DichVuDTO dto);

    DichVuDTO update(String maDv, DichVuDTO dto);

    void delete(String maDv);

}
