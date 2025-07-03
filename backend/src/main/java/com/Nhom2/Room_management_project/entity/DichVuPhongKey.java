package com.Nhom2.Room_management_project.entity;

import java.io.Serializable;
import java.util.Date;
import java.util.Objects;

import jakarta.persistence.Embeddable;
import jakarta.persistence.Temporal;
import jakarta.persistence.TemporalType;

@Embeddable
public class DichVuPhongKey implements Serializable {

    private String maDv;
    private String maPt;

    @Temporal(TemporalType.TIMESTAMP)
    private Date thoiGianTao;

    public DichVuPhongKey() {
    }

    public DichVuPhongKey(String maDv, String maPt, Date thoiGianTao) {
        this.maDv = maDv;
        this.maPt = maPt;
        this.thoiGianTao = thoiGianTao;
    }

    public String getMaDv() {
        return maDv;
    }

    public void setMaDv(String maDv) {
        this.maDv = maDv;
    }

    public String getMaPt() {
        return maPt;
    }

    public void setMaPt(String maPt) {
        this.maPt = maPt;
    }

    public Date getThoiGianTao() {
        return thoiGianTao;
    }

    public void setThoiGianTao(Date thoiGianTao) {
        this.thoiGianTao = thoiGianTao;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o)
            return true;
        if (!(o instanceof DichVuPhongKey))
            return false;
        DichVuPhongKey that = (DichVuPhongKey) o;
        return Objects.equals(maDv, that.maDv) &&
                Objects.equals(maPt, that.maPt) &&
                Objects.equals(thoiGianTao, that.thoiGianTao);
    }

    @Override
    public int hashCode() {
        return Objects.hash(maDv, maPt, thoiGianTao);
    }

}
