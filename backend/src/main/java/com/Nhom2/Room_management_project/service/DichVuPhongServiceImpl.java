package com.Nhom2.Room_management_project.service;

import com.Nhom2.Room_management_project.dto.DichVuPhongDTO;
import com.Nhom2.Room_management_project.entity.DichVuPhong;
import com.Nhom2.Room_management_project.entity.DichVuPhongKey;
import com.Nhom2.Room_management_project.mapper.DichVuPhongMapper;
import com.Nhom2.Room_management_project.repository.DichVuPhongRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Date;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class DichVuPhongServiceImpl implements DichVuPhongService {

    @Autowired
    private DichVuPhongRepository dichVuPhongRepository;

    @Override
    public List<DichVuPhongDTO> getAll() {
        return dichVuPhongRepository.findAll()
                .stream()
                .map(DichVuPhongMapper::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    public DichVuPhongDTO getById(String maDv, String maPt, Date thoiGianTao) {
        DichVuPhongKey key = new DichVuPhongKey(maDv, maPt, thoiGianTao);
        DichVuPhong entity = dichVuPhongRepository.findById(key)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy bản ghi dịch vụ phòng."));
        return DichVuPhongMapper.toDTO(entity);
    }

    @Override
    public DichVuPhongDTO create(DichVuPhongDTO dto) {
        DichVuPhong entity = DichVuPhongMapper.toEntity(dto);
        dichVuPhongRepository.save(entity);
        return DichVuPhongMapper.toDTO(entity);
    }

    @Override
    public DichVuPhongDTO update(String maDv, String maPt, Date thoiGianTao, DichVuPhongDTO dto) {
        DichVuPhongKey key = new DichVuPhongKey(maDv, maPt, thoiGianTao);
        DichVuPhong existing = dichVuPhongRepository.findById(key)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy bản ghi để cập nhật."));

        existing.setTrangThai(dto.getTrangThai());

        dichVuPhongRepository.save(existing);
        return DichVuPhongMapper.toDTO(existing);
    }

    @Override
    public void delete(String maDv, String maPt, Date thoiGianTao) {
        DichVuPhongKey key = new DichVuPhongKey(maDv, maPt, thoiGianTao);
        dichVuPhongRepository.deleteById(key);
    }
}