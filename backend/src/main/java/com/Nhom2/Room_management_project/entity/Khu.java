/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

/**
 *
 * @author ASUS
 */
@Entity
@Table(name = "khu")
public class Khu {

    @Id
    @Column(name = "ma_khu", length = 10)
    private String maKhu;

    @Column(name = "ten_khu", length = 20)
    private String tenKhu;

    @Column(name = "gia_tien")
    private Integer giaTien;

    public Khu() {
    }

    public Khu(String maKhu, String tenKhu, Integer giaTien) {
        this.maKhu = maKhu;
        this.tenKhu = tenKhu;
        this.giaTien = giaTien;
    }

    public String getMaKhu() {
        return maKhu;
    }

    public void setMaKhu(String maKhu) {
        this.maKhu = maKhu;
    }

    public String getTenKhu() {
        return tenKhu;
    }

    public void setTenKhu(String tenKhu) {
        this.tenKhu = tenKhu;
    }

    public Integer getGiaTien() {
        return giaTien;
    }

    public void setGiaTien(Integer giaTien) {
        this.giaTien = giaTien;
    }
}