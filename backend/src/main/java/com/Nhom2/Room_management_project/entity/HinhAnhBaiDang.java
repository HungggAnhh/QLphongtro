package com.Nhom2.Room_management_project.entity;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;

@Entity
@Table(name = "hinh_anh_bai_dang")
public class HinhAnhBaiDang {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(name = "ten_file_anh", nullable = false, length = 255)
    private String tenFileAnh;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "id_bai_dang", nullable = false)
    @JsonBackReference // tránh vòng lặp JSON khi serialize
    private BaiDang baiDang;

    public HinhAnhBaiDang() {}

    public HinhAnhBaiDang(String tenFileAnh, BaiDang baiDang) {
        this.tenFileAnh = tenFileAnh;
        this.baiDang = baiDang;
    }

    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }

    public String getTenFileAnh() { return tenFileAnh; }
    public void setTenFileAnh(String tenFileAnh) { this.tenFileAnh = tenFileAnh; }

    public BaiDang getBaiDang() { return baiDang; }
    public void setBaiDang(BaiDang baiDang) { this.baiDang = baiDang; }

    // equals/hashCode theo id để JPA quản lý collection
    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof HinhAnhBaiDang)) return false;
        HinhAnhBaiDang other = (HinhAnhBaiDang) o;
        return id != null && id.equals(other.id);
    }
    @Override
    public int hashCode() {
        return getClass().hashCode();
    }
}
