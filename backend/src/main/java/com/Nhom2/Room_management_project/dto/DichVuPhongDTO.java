package com.Nhom2.Room_management_project.dto;

import java.util.Date;

public class DichVuPhongDTO {
    private String maDv;
    private String maPt;
    private Date thoiGianTao;
    private Boolean trangThai;

    public DichVuPhongDTO() {
    }

    public DichVuPhongDTO(String maDv, String maPt, Date thoiGianTao, Boolean trangThai) {
        this.maDv = maDv;
        this.maPt = maPt;
        this.thoiGianTao = thoiGianTao;
        this.trangThai = trangThai;
    }

    public String getMaDv() {
        return maDv;
    }

    public void setMaDv(String maDv) {
        this.maDv = maDv;
    }

    public String getMaPt() {
        return maPt;
    }

    public void setMaPt(String maPt) {
        this.maPt = maPt;
    }

    public Date getThoiGianTao() {
        return thoiGianTao;
    }

    public void setThoiGianTao(Date thoiGianTao) {
        this.thoiGianTao = thoiGianTao;
    }

    public Boolean getTrangThai() {
        return trangThai;
    }

    public void setTrangThai(Boolean trangThai) {
        this.trangThai = trangThai;
    }
}
