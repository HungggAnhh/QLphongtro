/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Interface.java to edit this template
 */

package com.Nhom2.Room_management_project.service;
import java.util.List;

import com.Nhom2.Room_management_project.dto.ThietBiPhongDTO;

public interface ThietBiPhongService {

    List<ThietBiPhongDTO> getAll();

    ThietBiPhongDTO getById(String maTb, String maPt);

    ThietBiPhongDTO create(ThietBiPhongDTO dto);

    ThietBiPhongDTO update(String maTb, String maPt, ThietBiPhongDTO dto);

    void delete(String maTb, String maPt);
}