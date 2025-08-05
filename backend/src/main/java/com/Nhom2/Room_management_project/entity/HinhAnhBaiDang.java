package com.Nhom2.Room_management_project.entity;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
@Entity
@Table(name = "hinh_anh_bai_dang")
public class HinhAnhBaiDang {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private String tenFileAnh;

    @ManyToOne
    @JoinColumn(name = "id_bai_dang")
    private BaiDang baiDang;

    public HinhAnhBaiDang() {
    }

    public HinhAnhBaiDang(BaiDang baiDang, int id, String tenFileAnh) {
        this.baiDang = baiDang;
        this.id = id;
        this.tenFileAnh = tenFileAnh;
    }

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public String getTenFileAnh() {
        return tenFileAnh;
    }

    public void setTenFileAnh(String tenFileAnh) {
        this.tenFileAnh = tenFileAnh;
    }

    public BaiDang getBaiDang() {
        return baiDang;
    }

    public void setBaiDang(BaiDang baiDang) {
        this.baiDang = baiDang;
    }

    
}
