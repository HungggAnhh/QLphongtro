/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

package com.Nhom2.Room_management_project.security;

import java.util.ArrayList;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import com.Nhom2.Room_management_project.entity.NguoiDung;
import com.Nhom2.Room_management_project.repository.NguoiDungRepository;


@Service
public class CustomUserDetailsService implements UserDetailsService {

    @Autowired private NguoiDungRepository nguoiDungRepo;

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        NguoiDung user = nguoiDungRepo.findByTenDangNhap(username)
            .orElseThrow(() -> new UsernameNotFoundException("Không tìm thấy người dùng"));

        return new org.springframework.security.core.userdetails.User(
            user.getTenDangNhap(), user.getMatKhau(), new ArrayList<>());
    }
}
