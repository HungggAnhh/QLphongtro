package com.Nhom2.Room_management_project.dto;




public class PhongTroDTO {

    private String maPt;
    private String maKhu;
    private String tenPhong;
    private Integer slToiDa;
    private Boolean trangThai;
    private Boolean trangThaiThue;
    private Integer soLuongHienTai;

    public PhongTroDTO() {
    }

    public PhongTroDTO(String maPt, String maKhu, String tenPhong, Integer slToiDa,
                       Boolean trangThai, Boolean trangThaiThue, Integer soLuongHienTai) {
        this.maPt = maPt;
        this.maKhu = maKhu;
        this.tenPhong = tenPhong;
        this.slToiDa = slToiDa;
        this.trangThai = trangThai;
        this.trangThaiThue = trangThaiThue;
        this.soLuongHienTai = soLuongHienTai;
    }

    public String getMaPt() {
        return maPt;
    }

    public void setMaPt(String maPt) {
        this.maPt = maPt;
    }

    public String getMaKhu() {
        return maKhu;
    }

    public void setMaKhu(String maKhu) {
        this.maKhu = maKhu;
    }

    public String getTenPhong() {
        return tenPhong;
    }

    public void setTenPhong(String tenPhong) {
        this.tenPhong = tenPhong;
    }

    public Integer getSlToiDa() {
        return slToiDa;
    }

    public void setSlToiDa(Integer slToiDa) {
        this.slToiDa = slToiDa;
    }

    public Boolean getTrangThai() {
        return trangThai;
    }

    public void setTrangThai(Boolean trangThai) {
        this.trangThai = trangThai;
    }

    public Boolean getTrangThaiThue() {
        return trangThaiThue;
    }

    public void setTrangThaiThue(Boolean trangThaiThue) {
        this.trangThaiThue = trangThaiThue;
    }

    public Integer getSoLuongHienTai() {
        return soLuongHienTai;
    }

    public void setSoLuongHienTai(Integer soLuongHienTai) {
        this.soLuongHienTai = soLuongHienTai;
    }
}