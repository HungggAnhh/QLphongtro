package com.Nhom2.Room_management_project.entity;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;
import java.util.Objects;

@Entity
@Table(name = "hinh_anh_bai_dang")
public class HinhAnhBaiDang {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(name = "ten_file_anh", length = 255)
    private String tenFileAnh;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "id_bai_dang", nullable = false) // <-- KHỚP DB
    @JsonBackReference
    private BaiDang baiDang;

    public Integer getId(){ return id; }
    public String getTenFileAnh(){ return tenFileAnh; }
    public void setTenFileAnh(String v){ this.tenFileAnh = v; }
    public BaiDang getBaiDang(){ return baiDang; }
    public void setBaiDang(BaiDang v){ this.baiDang = v; }

    @Override public boolean equals(Object o){ return o instanceof HinhAnhBaiDang that && id!=null && Objects.equals(id,that.id); }
    @Override public int hashCode(){ return getClass().hashCode(); }
}
