package com.Nhom2.Room_management_project.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;

import com.Nhom2.Room_management_project.dto.DichVuDTO;
import com.Nhom2.Room_management_project.entity.DichVu;
import com.Nhom2.Room_management_project.mapper.DichVuMapper;
import com.Nhom2.Room_management_project.repository.DichVuRepository;

@Service
public class DichVuServiceImpl implements DichVuService {

    @Autowired
    private DichVuRepository dichVuRepository;

    @Override
    public List<DichVuDTO> getAll() {
        List<DichVu> entities = dichVuRepository.findAll();
        return entities.stream()
                .map(DichVuMapper::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    public DichVuDTO getById(String maDv) {
        DichVu dichVu = dichVuRepository.findById(maDv)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy dịch vụ với mã: " + maDv));
        return DichVuMapper.toDTO(dichVu);
    }

    @Override
    public DichVuDTO create(DichVuDTO dto) {
        DichVu entity = DichVuMapper.toEntity(dto);
        entity = dichVuRepository.save(entity); // Sửa lỗi: gán lại entity đã lưu
        return DichVuMapper.toDTO(entity);
    }

    @Override
    public DichVuDTO update(String maDv, DichVuDTO dto) {
        DichVu existing = dichVuRepository.findById(maDv)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy dịch vụ để cập nhật"));

        existing.setTenDv(dto.getTenDv());
        existing.setDonGia(dto.getDonGia());
        existing.setDonViTinh(dto.getDonViTinh());

        existing = dichVuRepository.save(existing); // Sửa lỗi: gán lại entity đã lưu
        return DichVuMapper.toDTO(existing);
    }

    @Override
    public void delete(String maDv) {
        try {
            dichVuRepository.deleteById(maDv);
        } catch (DataIntegrityViolationException e) {
            throw new RuntimeException("Không thể xoá dịch vụ vì đang được sử dụng trong phòng.");
        }
    }
}