/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

/**
 *
 * @author ASUS
 */
@Entity
@Table(name = "Khu")
public class Khu {

    @Id
    private String MaKhu;
    private String TenKhu;
    private Integer GiaTien;

    public Khu(Integer GiaTien, String MaKhu, String TenKhu) {
        this.GiaTien = GiaTien;
        this.MaKhu = MaKhu;
        this.TenKhu = TenKhu;
    }

    public String getMaKhu() {
        return MaKhu;
    }

    public void setMaKhu(String MaKhu) {
        this.MaKhu = MaKhu;
    }

    public String getTenKhu() {
        return TenKhu;
    }

    public void setTenKhu(String TenKhu) {
        this.TenKhu = TenKhu;
    }

    public Integer getGiaTien() {
        return GiaTien;
    }

    public void setGiaTien(Integer GiaTien) {
        this.GiaTien = GiaTien;
    }



}
