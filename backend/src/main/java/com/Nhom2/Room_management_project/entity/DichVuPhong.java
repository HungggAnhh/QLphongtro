package com.Nhom2.Room_management_project.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "dich_vu_phong")
public class DichVuPhong {

    @EmbeddedId
    private DichVuPhongKey id;

    @Column(name = "trang_thai")
    private Boolean trangThai;

    public DichVuPhong() {
    }

    public DichVuPhong(DichVuPhongKey id, Boolean trangThai) {
        this.id = id;
        this.trangThai = trangThai;
    }

    public DichVuPhongKey getId() {
        return id;
    }

    public void setId(DichVuPhongKey id) {
        this.id = id;
    }

    public Boolean getTrangThai() {
        return trangThai;
    }

    public void setTrangThai(Boolean trangThai) {
        this.trangThai = trangThai;
    }
}
