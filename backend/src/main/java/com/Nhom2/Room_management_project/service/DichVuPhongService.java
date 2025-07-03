package com.Nhom2.Room_management_project.service;

import com.Nhom2.Room_management_project.dto.DichVuPhongDTO;

import java.util.Date;
import java.util.List;

public interface DichVuPhongService {
    List<DichVuPhongDTO> getAll();

    DichVuPhongDTO getById(String maDv, String maPt, Date thoiGianTao);

    DichVuPhongDTO create(DichVuPhongDTO dto);

    DichVuPhongDTO update(String maDv, String maPt, Date thoiGianTao, DichVuPhongDTO dto);

    void delete(String maDv, String maPt, Date thoiGianTao);
}
