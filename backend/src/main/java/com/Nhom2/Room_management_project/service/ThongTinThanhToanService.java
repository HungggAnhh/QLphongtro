/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Interface.java to edit this template
 */

package com.Nhom2.Room_management_project.service;


import java.util.List;

import com.Nhom2.Room_management_project.dto.ThongTinThanhToanDTO;

public interface ThongTinThanhToanService {

    List<ThongTinThanhToanDTO> getAll();

    ThongTinThanhToanDTO getById(String maTt);

    ThongTinThanhToanDTO create(ThongTinThanhToanDTO dto);

    ThongTinThanhToanDTO update(String maTt, ThongTinThanhToanDTO dto);

    void delete(String maTt);
}