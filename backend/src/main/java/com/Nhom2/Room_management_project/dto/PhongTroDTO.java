/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.dto;

/**
 *
 * @author ASUS
 */
public class PhongTroDTO {
    private String MaPT;
    private String TenPhong;
    private String MaKhu;
    private Integer SLToiDa;
    private Boolean TrangThaiThue;

    public PhongTroDTO(String MaKhu, String MaPT, Integer SLToiDa, String TenPhong, Boolean TrangThaiThue) {
        this.MaKhu = MaKhu;
        this.MaPT = MaPT;
        this.SLToiDa = SLToiDa;
        this.TenPhong = TenPhong;
        this.TrangThaiThue = TrangThaiThue;
    }

    public String getMaPT() {
        return MaPT;
    }

    public void setMaPT(String MaPT) {
        this.MaPT = MaPT;
    }

    public String getTenPhong() {
        return TenPhong;
    }

    public void setTenPhong(String TenPhong) {
        this.TenPhong = TenPhong;
    }

    public String getMaKhu() {
        return MaKhu;
    }

    public void setMaKhu(String MaKhu) {
        this.MaKhu = MaKhu;
    }

    public Integer getSLToiDa() {
        return SLToiDa;
    }

    public void setSLToiDa(Integer SLToiDa) {
        this.SLToiDa = SLToiDa;
    }

    public Boolean isTrangThaiThue() {
        return TrangThaiThue;
    }

    public void setTrangThaiThue(Boolean TrangThaiThue) {
        this.TrangThaiThue = TrangThaiThue;
    }


}
