    /*
    * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
    * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
    */

    package com.Nhom2.Room_management_project.mapper;

    import com.Nhom2.Room_management_project.dto.TaiKhoanDTO;
    import com.Nhom2.Room_management_project.entity.NguoiDung;

    /**
     *
     * @author ASUS
     */
    public class TaiKhoanMapper {
        public static TaiKhoanDTO toDTO(NguoiDung entity) {
        TaiKhoanDTO dto = new TaiKhoanDTO();
        dto.setId(entity.getId());
        dto.setTenDangNhap(entity.getTenDangNhap());
        dto.setMatKhau(entity.getMatKhau());
        dto.setVaiTro(entity.getVaiTro()); // thêm dòng này
        return dto;
    }

    public static NguoiDung toEntity(TaiKhoanDTO dto) {
            
            NguoiDung entity = new NguoiDung();
            entity.setId(dto.getId());
            entity.setTenDangNhap(dto.getTenDangNhap());
            entity.setMatKhau(dto.getMatKhau());
            entity.setVaiTro(dto.getVaiTro()); // thêm dòng này
            return entity;
        }
    }