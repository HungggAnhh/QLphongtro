
package com.Nhom2.Room_management_project.dto;

import java.util.Date;


public class ThongTinThanhToanDTO {

    private String maTt;
    private String maKt;
    private String maPt;
    private Date thangNam;
    private Integer tienPhong;
    private Integer tienDien;
    private Integer tienNuoc;
    private Integer tienDichVu;
    private Integer tongTien;
    private Boolean daThanhToan;
    private Date ngayThanhToan;

    public ThongTinThanhToanDTO() {
    }

    public ThongTinThanhToanDTO(String maTt, String maKt, String maPt, Date thangNam, Integer tienPhong, Integer tienDien, Integer tienNuoc, Integer tienDichVu, Integer tongTien, Boolean daThanhToan, Date ngayThanhToan) {
        this.maTt = maTt;
        this.maKt = maKt;
        this.maPt = maPt;
        this.thangNam = thangNam;
        this.tienPhong = tienPhong;
        this.tienDien = tienDien;
        this.tienNuoc = tienNuoc;
        this.tienDichVu = tienDichVu;
        this.tongTien = tongTien;
        this.daThanhToan = daThanhToan;
        this.ngayThanhToan = ngayThanhToan;
    }

    public String getMaTt() {
        return maTt;
    }

    public void setMaTt(String maTt) {
        this.maTt = maTt;
    }

    public String getMaKt() {
        return maKt;
    }

    public void setMaKt(String maKt) {
        this.maKt = maKt;
    }

    public String getMaPt() {
        return maPt;
    }

    public void setMaPt(String maPt) {
        this.maPt = maPt;
    }

    public Date getThangNam() {
        return thangNam;
    }

    public void setThangNam(Date thangNam) {
        this.thangNam = thangNam;
    }

    public Integer getTienPhong() {
        return tienPhong;
    }

    public void setTienPhong(Integer tienPhong) {
        this.tienPhong = tienPhong;
    }

    public Integer getTienDien() {
        return tienDien;
    }

    public void setTienDien(Integer tienDien) {
        this.tienDien = tienDien;
    }

    public Integer getTienNuoc() {
        return tienNuoc;
    }

    public void setTienNuoc(Integer tienNuoc) {
        this.tienNuoc = tienNuoc;
    }

    public Integer getTienDichVu() {
        return tienDichVu;
    }

    public void setTienDichVu(Integer tienDichVu) {
        this.tienDichVu = tienDichVu;
    }

    public Integer getTongTien() {
        return tongTien;
    }

    public void setTongTien(Integer tongTien) {
        this.tongTien = tongTien;
    }

    public Boolean getDaThanhToan() {
        return daThanhToan;
    }

    public void setDaThanhToan(Boolean daThanhToan) {
        this.daThanhToan = daThanhToan;
    }

    public Date getNgayThanhToan() {
        return ngayThanhToan;
    }

    public void setNgayThanhToan(Date ngayThanhToan) {
        this.ngayThanhToan = ngayThanhToan;
    }
}