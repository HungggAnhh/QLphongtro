
package com.Nhom2.Room_management_project.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.Nhom2.Room_management_project.entity.PhongTro;
import com.Nhom2.Room_management_project.repository.PhongTroRepository;


@Service
public class PhongTroService {

    @Autowired
    private PhongTroRepository phongTroRepo;

    public List<PhongTro> getAll() {
        return phongTroRepo.findAll();
    }

    public PhongTro getById(String maPT) {
        return phongTroRepo.findById(maPT).orElse(null);
    }

    public PhongTro save(PhongTro phongTro) {
        return phongTroRepo.save(phongTro);
    }

    public void delete(String maPT) {
        phongTroRepo.deleteById(maPT);
    }


}
