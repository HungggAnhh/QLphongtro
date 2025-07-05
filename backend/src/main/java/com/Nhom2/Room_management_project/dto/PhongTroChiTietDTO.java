/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.dto;

import java.util.List;

/**
 *
 * @author ASUS
 */
public class PhongTroChiTietDTO {
    private List<KhachTroDTO> khachTro;
    private List<ThietBiPhongDTO> thietBiPhong;
    private List<DichVuPhongDTO> dichVuPhong;

    public PhongTroChiTietDTO() {
    }

    public PhongTroChiTietDTO(List<KhachTroDTO> khachTro, List<ThietBiPhongDTO> thietBiPhong, List<DichVuPhongDTO> dichVuPhong) {
        this.khachTro = khachTro;
        this.thietBiPhong = thietBiPhong;
        this.dichVuPhong = dichVuPhong;
    }

    public List<KhachTroDTO> getKhachTro() {
        return khachTro;
    }

    public void setKhachTro(List<KhachTroDTO> khachTro) {
        this.khachTro = khachTro;
    }

    public List<ThietBiPhongDTO> getThietBiPhong() {
        return thietBiPhong;
    }

    public void setThietBiPhong(List<ThietBiPhongDTO> thietBiPhong) {
        this.thietBiPhong = thietBiPhong;
    }

    public List<DichVuPhongDTO> getDichVuPhong() {
        return dichVuPhong;
    }

    public void setDichVuPhong(List<DichVuPhongDTO> dichVuPhong) {
        this.dichVuPhong = dichVuPhong;
    }
}
