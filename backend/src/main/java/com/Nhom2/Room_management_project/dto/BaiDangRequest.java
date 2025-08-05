/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.dto;

/**
 *
 * @author ASUS
 */
public class BaiDangRequest {
    private String maPt;
    private int idNguoiDung;
    private String moTa;
    private String tienNghi;

    public BaiDangRequest() {
    }

    public BaiDangRequest(int idNguoiDung, String maPt, String moTa, String tienNghi) {
        this.idNguoiDung = idNguoiDung;
        this.maPt = maPt;
        this.moTa = moTa;
        this.tienNghi = tienNghi;
    }

    public String getMaPt() {
        return maPt;
    }

    public void setMaPt(String maPt) {
        this.maPt = maPt;
    }

    public int getIdNguoiDung() {
        return idNguoiDung;
    }

    public void setIdNguoiDung(int idNguoiDung) {
        this.idNguoiDung = idNguoiDung;
    }

    public String getMoTa() {
        return moTa;
    }

    public void setMoTa(String moTa) {
        this.moTa = moTa;
    }

    public String getTienNghi() {
        return tienNghi;
    }

    public void setTienNghi(String tienNghi) {
        this.tienNghi = tienNghi;
    }


}
