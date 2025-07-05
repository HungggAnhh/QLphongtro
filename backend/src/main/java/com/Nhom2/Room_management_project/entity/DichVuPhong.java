package com.Nhom2.Room_management_project.entity;

import jakarta.persistence.Column;
import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.MapsId;
import jakarta.persistence.Table;

@Entity
@Table(name = "dich_vu_phong")
public class DichVuPhong {

    @EmbeddedId
    private DichVuPhongKey id;

    @ManyToOne
    @MapsId("maDv")
    @JoinColumn(name = "ma_dv")
    private DichVu dichVu;

    @ManyToOne
    @MapsId("maPt")
    @JoinColumn(name = "ma_pt")
    private PhongTro phongTro;

    @Column(name = "trang_thai")
    private Boolean trangThai;

    public DichVuPhong() {
    }

    public DichVuPhong(DichVu dichVu, DichVuPhongKey id, PhongTro phongTro, Boolean trangThai) {
        this.dichVu = dichVu;
        this.id = id;
        this.phongTro = phongTro;
        this.trangThai = trangThai;
    }

    public DichVuPhongKey getId() {
        return id;
    }

    public void setId(DichVuPhongKey id) {
        this.id = id;
    }

    public DichVu getDichVu() {
        return dichVu;
    }

    public void setDichVu(DichVu dichVu) {
        this.dichVu = dichVu;
    }

    public PhongTro getPhongTro() {
        return phongTro;
    }

    public void setPhongTro(PhongTro phongTro) {
        this.phongTro = phongTro;
    }

    public Boolean getTrangThai() {
        return trangThai;
    }

    public void setTrangThai(Boolean trangThai) {
        this.trangThai = trangThai;
    }
}
    