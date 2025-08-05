package com.Nhom2.Room_management_project.entity;

import java.util.Date;
import java.util.List;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;


@Entity
@Table(name = "bai_dang")
public class BaiDang {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @ManyToOne
    @JoinColumn(name = "ma_pt")
    private PhongTro phongTro;

    @ManyToOne
    @JoinColumn(name = "id_nguoi_dung")
    private NguoiDung nguoiDung;

    private String moTa;
    private String tienNghi;

    @Column(name = "ngay_dang")
    private Date ngayDang;

    @OneToMany(mappedBy = "baiDang", cascade = CascadeType.ALL)
    private List<HinhAnhBaiDang> hinhAnhs;

    public BaiDang() {
    }

    public BaiDang(List<HinhAnhBaiDang> hinhAnhs, int id, String moTa, Date ngayDang, NguoiDung nguoiDung, PhongTro phongTro, String tienNghi) {
        this.hinhAnhs = hinhAnhs;
        this.id = id;
        this.moTa = moTa;
        this.ngayDang = ngayDang;
        this.nguoiDung = nguoiDung;
        this.phongTro = phongTro;
        this.tienNghi = tienNghi;
    }

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public PhongTro getPhongTro() {
        return phongTro;
    }

    public void setPhongTro(PhongTro phongTro) {
        this.phongTro = phongTro;
    }

    public NguoiDung getNguoiDung() {
        return nguoiDung;
    }

    public void setNguoiDung(NguoiDung nguoiDung) {
        this.nguoiDung = nguoiDung;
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

    public Date getNgayDang() {
        return ngayDang;
    }

    public void setNgayDang(Date ngayDang) {
        this.ngayDang = ngayDang;
    }

    public List<HinhAnhBaiDang> getHinhAnhs() {
        return hinhAnhs;
    }

    public void setHinhAnhs(List<HinhAnhBaiDang> hinhAnhs) {
        this.hinhAnhs = hinhAnhs;
    }
    
    
}