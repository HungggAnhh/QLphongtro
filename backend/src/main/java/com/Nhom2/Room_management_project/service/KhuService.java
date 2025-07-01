/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Interface.java to edit this template
 */

package com.Nhom2.Room_management_project.service;

import java.util.List;

import com.Nhom2.Room_management_project.dto.KhuDTO;



/**
 *
 * @author ASUS
 */
public interface KhuService {
    List<KhuDTO> getAll();

    KhuDTO getById(String maKhu);

    KhuDTO create(KhuDTO dto);

    KhuDTO update(String maKhu, KhuDTO dto);

    void delete(String maKhu);

}
