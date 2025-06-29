package com.Nhom2.Room_management_project.dto;




public class PhongTroDTO {

    private String maPT;
    private String maKhu;
    private String tenPhong;
    private int slToiDa;
    private boolean trangThai;
    private boolean trangThaiThue;
    private int soLuongHienTai;

    public PhongTroDTO() {}

    public PhongTroDTO(String maPT, String maKhu, String tenPhong, int slToiDa,
                       boolean trangThai, boolean trangThaiThue, int soLuongHienTai) {
        this.maPT = maPT;
        this.maKhu = maKhu;
        this.tenPhong = tenPhong;
        this.slToiDa = slToiDa;
        this.trangThai = trangThai;
        this.trangThaiThue = trangThaiThue;
        this.soLuongHienTai = soLuongHienTai;
    }

    // Getter + Setter (tự viết hoặc dùng IDE Generate)
    // ...

    public String getMaPT() {
        return maPT;
    }

    public void setMaPT(String maPT) {
        this.maPT = maPT;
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

    public int getSlToiDa() {
        return slToiDa;
    }

    public void setSlToiDa(int slToiDa) {
        this.slToiDa = slToiDa;
    }

    public boolean isTrangThai() {
        return trangThai;
    }

    public void setTrangThai(boolean trangThai) {
        this.trangThai = trangThai;
    }

    public boolean isTrangThaiThue() {
        return trangThaiThue;
    }

    public void setTrangThaiThue(boolean trangThaiThue) {
        this.trangThaiThue = trangThaiThue;
    }

    public int getSoLuongHienTai() {
        return soLuongHienTai;
    }

    public void setSoLuongHienTai(int soLuongHienTai) {
        this.soLuongHienTai = soLuongHienTai;
    }

    public Integer getSLToiDa() {
        throw new UnsupportedOperationException("Not supported yet.");
    }

}
