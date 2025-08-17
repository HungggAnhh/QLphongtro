package com.Nhom2.Room_management_project.dto;





public class HoaDonTongDTO {
    private String maPhong;
    private String thang;   // bạn có thể thêm cột tháng vào bảng nếu chưa có

    // Điện
    private Integer dienCu;
    private Integer dienMoi;
    private Integer dienTieuThu;
    private Integer tienDien;

    // Nước
    private Integer nuocCu;
    private Integer nuocMoi;
    private Integer nuocTieuThu;
    private Integer tienNuoc;

    // Tổng
    private Integer tongTien;

    public HoaDonTongDTO() {}

    public HoaDonTongDTO(String maPhong, String thang,
                         Integer dienCu, Integer dienMoi, Integer dienTieuThu, Integer tienDien,
                         Integer nuocCu, Integer nuocMoi, Integer nuocTieuThu, Integer tienNuoc,
                         Integer tongTien) {
        this.maPhong = maPhong;
        this.thang = thang;
        this.dienCu = dienCu;
        this.dienMoi = dienMoi;
        this.dienTieuThu = dienTieuThu;
        this.tienDien = tienDien;
        this.nuocCu = nuocCu;
        this.nuocMoi = nuocMoi;
        this.nuocTieuThu = nuocTieuThu;
        this.tienNuoc = tienNuoc;
        this.tongTien = tongTien;
    }

    // Getters & Setters
    public String getMaPhong() { return maPhong; }
    public void setMaPhong(String maPhong) { this.maPhong = maPhong; }

    public String getThang() { return thang; }
    public void setThang(String thang) { this.thang = thang; }

    public Integer getDienCu() { return dienCu; }
    public void setDienCu(Integer dienCu) { this.dienCu = dienCu; }

    public Integer getDienMoi() { return dienMoi; }
    public void setDienMoi(Integer dienMoi) { this.dienMoi = dienMoi; }

    public Integer getDienTieuThu() { return dienTieuThu; }
    public void setDienTieuThu(Integer dienTieuThu) { this.dienTieuThu = dienTieuThu; }

    public Integer getTienDien() { return tienDien; }
    public void setTienDien(Integer tienDien) { this.tienDien = tienDien; }

    public Integer getNuocCu() { return nuocCu; }
    public void setNuocCu(Integer nuocCu) { this.nuocCu = nuocCu; }

    public Integer getNuocMoi() { return nuocMoi; }
    public void setNuocMoi(Integer nuocMoi) { this.nuocMoi = nuocMoi; }

    public Integer getNuocTieuThu() { return nuocTieuThu; }
    public void setNuocTieuThu(Integer nuocTieuThu) { this.nuocTieuThu = nuocTieuThu; }

    public Integer getTienNuoc() { return tienNuoc; }
    public void setTienNuoc(Integer tienNuoc) { this.tienNuoc = tienNuoc; }

    public Integer getTongTien() { return tongTien; }
    public void setTongTien(Integer tongTien) { this.tongTien = tongTien; }
}
