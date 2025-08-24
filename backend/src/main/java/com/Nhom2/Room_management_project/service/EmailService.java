package com.Nhom2.Room_management_project.service;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    public void sendOtpEmail(String toEmail, String otp) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(toEmail);
            message.setSubject("Xác thực OTP - Quản lý phòng trọ");
            message.setText("Xin chào,\n\nMã OTP của bạn là: " + otp + "\n\nTrân trọng,\nHệ thống Quản lý phòng trọ");
            message.setFrom("YOUR_EMAIL@gmail.com");

            mailSender.send(message);
            System.out.println("✅ Gửi OTP thành công đến: " + toEmail);
        } catch (Exception e) {
            System.err.println("❌ Gửi OTP thất bại: " + e.getMessage());
        }
    }
}