/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.entity;

import java.util.Objects;

import jakarta.persistence.Embeddable;

/**
 *
 * @author ASUS
 */
@Embeddable
public class ThietBiPhongKey {
    private String maTb;
    private String maPt;

    public ThietBiPhongKey() {
    }

    public ThietBiPhongKey(String maPt, String maTb) {
        this.maPt = maPt;
        this.maTb = maTb;
    }

    public String getMaTb() {
        return maTb;
    }

    public void setMaTb(String maTb) {
        this.maTb = maTb;
    }

    public String getMaPt() {
        return maPt;
    }

    public void setMaPt(String maPt) {
        this.maPt = maPt;
    }
    
    @Override
    public boolean equals(Object o) {
        if (this == o)
            return true;
        if (!(o instanceof ThietBiPhongKey))
            return false;
        ThietBiPhongKey that = (ThietBiPhongKey) o;
        return Objects.equals(maTb, that.maTb) && Objects.equals(maPt, that.maPt);

    }
      @Override
    public int hashCode() {
        return Objects.hash(maTb, maPt);
    }
}
