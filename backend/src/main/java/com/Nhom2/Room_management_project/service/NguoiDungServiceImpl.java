package com.Nhom2.Room_management_project.service;

import java.security.SecureRandom;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.Nhom2.Room_management_project.dto.AuthResponse;
import com.Nhom2.Room_management_project.dto.ForgotPasswordRequest;
import com.Nhom2.Room_management_project.dto.LoginRequest;
import com.Nhom2.Room_management_project.dto.NguoiDungDTO;
import com.Nhom2.Room_management_project.dto.RegisterRequest;
import com.Nhom2.Room_management_project.dto.ResetPasswordRequest;
import com.Nhom2.Room_management_project.entity.NguoiDung;
import com.Nhom2.Room_management_project.repository.NguoiDungRepository;
import com.Nhom2.Room_management_project.security.JwtTokenProvider;

@Service
public class NguoiDungServiceImpl implements NguoiDungService {

    @Autowired
    private NguoiDungRepository nguoiDungRepository;

    @Autowired
    private BCryptPasswordEncoder passwordEncoder;

    @Autowired
    private JwtTokenProvider jwtTokenProvider;

    @Autowired
    private EmailService emailService;

    // ===== Helpers =====
    private NguoiDungDTO toDTO(NguoiDung e) {
        if (e == null)
            return null;
        return new NguoiDungDTO(e.getId(), e.getTenDangNhap(), e.getEmail(), e.getVaiTro(), e.getNgayTao());
    }

    private String randomOTP() {
        SecureRandom rnd = new SecureRandom();
        int n = rnd.nextInt(1_000_000);
        return String.format("%06d", n);
    }

    private NguoiDung getByIdentifier(String identifier) {
        // tìm theo tên đăng nhập trước, nếu không có -> email
        Optional<NguoiDung> byUser = nguoiDungRepository.findByTenDangNhap(identifier);
        if (byUser.isPresent())
            return byUser.get();
        return nguoiDungRepository.findByEmail(identifier)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED,
                        "Sai tên đăng nhập/email hoặc mật khẩu"));
    }

    // ===== Public APIs =====

    @Override
    public NguoiDungDTO dangKy(RegisterRequest req) {
        if (req.getTenDangNhap() == null || req.getTenDangNhap().isBlank()
                || req.getEmail() == null || req.getEmail().isBlank()
                || req.getMatKhau() == null || req.getMatKhau().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Thiếu thông tin bắt buộc");
        }

        if (nguoiDungRepository.existsByTenDangNhap(req.getTenDangNhap())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Tên đăng nhập đã tồn tại");
        }
        if (nguoiDungRepository.existsByEmail(req.getEmail())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Email đã tồn tại");
        }

        NguoiDung e = new NguoiDung();
        e.setTenDangNhap(req.getTenDangNhap().trim());
        e.setEmail(req.getEmail().trim());
        e.setMatKhau(passwordEncoder.encode(req.getMatKhau()));
        e.setVaiTro("Người dùng"); // mặc định theo DB

        NguoiDung saved = nguoiDungRepository.save(e);
        return toDTO(saved);
    }

    @Override
    public AuthResponse dangNhap(LoginRequest req) {
        if (req.getIdentifier() == null || req.getIdentifier().isBlank()
                || req.getMatKhau() == null || req.getMatKhau().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Thiếu thông tin đăng nhập");
        }

        NguoiDung user = getByIdentifier(req.getIdentifier().trim());
        if (!passwordEncoder.matches(req.getMatKhau(), user.getMatKhau())) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Sai tên đăng nhập/email hoặc mật khẩu");
        }

        String token = jwtTokenProvider.generateToken(user);
        return new AuthResponse(token, toDTO(user));
    }

    // @Override
    // public String quenMatKhau(ForgotPasswordRequest req) {
    //     if (req.getEmail() == null || req.getEmail().isBlank()) {
    //         throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Email không được để trống");
    //     }
    //     NguoiDung user = nguoiDungRepository.findByEmail(req.getEmail().trim())
    //             .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Email không tồn tại"));

    //     String otp = randomOTP();
    //     user.setMaXacThuc(otp);            // LƯU THẲNG VÀO DB (cột ma_xac_thuc)
    //     nguoiDungRepository.save(user);

    //     // Nếu bạn có cấu hình mail, có thể gửi ở đây. Ở bản này mình chỉ lưu DB.
    //     return "Đã tạo OTP và lưu vào hệ thống. Vui lòng kiểm tra email đã cấu hình để nhận OTP (nếu có).";
    // }

    @Override
    public String quenMatKhau(ForgotPasswordRequest req) {
        Optional<NguoiDung> optional = nguoiDungRepository.findByEmail(req.getEmail());

        if (!optional.isPresent()) {
            throw new RuntimeException("Email không tồn tại trong hệ thống");
        }

        NguoiDung nguoiDung = optional.get();

        // Tạo OTP ngẫu nhiên 6 chữ số
        String otp = String.valueOf((int) (Math.random() * 900000) + 100000);
        nguoiDung.setMaXacThuc(otp);

        nguoiDungRepository.save(nguoiDung);

        // Gửi OTP qua email
        emailService.sendOtpEmail(req.getEmail(), otp);

        return "✅ Đã tạo OTP và gửi về email của bạn.";
    }

    @Override
    public String datLaiMatKhau(ResetPasswordRequest req) {
        if (req.getEmail() == null || req.getEmail().isBlank()
                || req.getOtp() == null || req.getOtp().isBlank()
                || req.getMatKhauMoi() == null || req.getMatKhauMoi().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Thiếu thông tin");
        }

        NguoiDung user = nguoiDungRepository.findByEmail(req.getEmail().trim())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Email không tồn tại"));

        if (user.getMaXacThuc() == null || !user.getMaXacThuc().equals(req.getOtp().trim())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "OTP không hợp lệ");
        }

        user.setMatKhau(passwordEncoder.encode(req.getMatKhauMoi()));
        user.setMaXacThuc(null); // xóa OTP sau khi dùng
        nguoiDungRepository.save(user);

        return "Đặt lại mật khẩu thành công";
    }

    @Override
    public NguoiDungDTO me(String bearerToken) {
        if (bearerToken == null || !bearerToken.startsWith("Bearer ")) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Thiếu token");
        }
        String token = bearerToken.substring(7);
        if (!jwtTokenProvider.validate(token)) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Token không hợp lệ");
        }
        String email = jwtTokenProvider.getEmailFromToken(token);
        NguoiDung user = nguoiDungRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Không tìm thấy người dùng"));
        return toDTO(user);
    }

    @Override
    public NguoiDung findByEmail(String email) {
        return nguoiDungRepository.findByEmail(email).orElse(null);
    }
}


// import java.security.SecureRandom;
// import java.util.Optional;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.http.HttpStatus;
// import org.springframework.mail.SimpleMailMessage;
// import org.springframework.mail.javamail.JavaMailSender;
// import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
// import org.springframework.stereotype.Service;
// import org.springframework.web.server.ResponseStatusException;

// import com.Nhom2.Room_management_project.dto.AuthResponse;
// import com.Nhom2.Room_management_project.dto.ForgotPasswordRequest;
// import com.Nhom2.Room_management_project.dto.LoginRequest;
// import com.Nhom2.Room_management_project.dto.NguoiDungDTO;
// import com.Nhom2.Room_management_project.dto.RegisterRequest;
// import com.Nhom2.Room_management_project.dto.ResetPasswordRequest;
// import com.Nhom2.Room_management_project.entity.NguoiDung;
// import com.Nhom2.Room_management_project.repository.NguoiDungRepository;
// import com.Nhom2.Room_management_project.security.JwtTokenProvider;

// @Service
// public class NguoiDungServiceImpl implements NguoiDungService {

//     @Autowired
//     private NguoiDungRepository nguoiDungRepository;

//     @Autowired
//     private BCryptPasswordEncoder passwordEncoder;

//     @Autowired
//     private JwtTokenProvider jwtTokenProvider;

//     @Autowired
//     private JavaMailSender mailSender;

//     // ===== Helpers =====
//     private NguoiDungDTO toDTO(NguoiDung e) {
//         if (e == null) return null;
//         return new NguoiDungDTO(e.getId(), e.getTenDangNhap(), e.getEmail(), e.getVaiTro(), e.getNgayTao());
//     }

//     private String randomOTP() {
//         SecureRandom rnd = new SecureRandom();
//         int n = rnd.nextInt(1_000_000);
//         return String.format("%06d", n);
//     }

//     private NguoiDung getByIdentifier(String identifier) {
//         Optional<NguoiDung> byUser = nguoiDungRepository.findByTenDangNhap(identifier);
//         if (byUser.isPresent()) return byUser.get();
//         return nguoiDungRepository.findByEmail(identifier)
//                 .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Sai tên đăng nhập/email hoặc mật khẩu"));
//     }

//     // ===== Public APIs =====

//     @Override
//     public NguoiDungDTO dangKy(RegisterRequest req) {
//         if (req.getTenDangNhap() == null || req.getTenDangNhap().isBlank()
//                 || req.getEmail() == null || req.getEmail().isBlank()
//                 || req.getMatKhau() == null || req.getMatKhau().isBlank()) {
//             throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Thiếu thông tin bắt buộc");
//         }

//         if (nguoiDungRepository.existsByTenDangNhap(req.getTenDangNhap())) {
//             throw new ResponseStatusException(HttpStatus.CONFLICT, "Tên đăng nhập đã tồn tại");
//         }
//         if (nguoiDungRepository.existsByEmail(req.getEmail())) {
//             throw new ResponseStatusException(HttpStatus.CONFLICT, "Email đã tồn tại");
//         }

//         NguoiDung e = new NguoiDung();
//         e.setTenDangNhap(req.getTenDangNhap().trim());
//         e.setEmail(req.getEmail().trim());
//         e.setMatKhau(passwordEncoder.encode(req.getMatKhau()));
//         e.setVaiTro("Người dùng"); // mặc định theo DB

//         NguoiDung saved = nguoiDungRepository.save(e);
//         return toDTO(saved);
//     }

//     @Override
//     public AuthResponse dangNhap(LoginRequest req) {
//         if (req.getIdentifier() == null || req.getIdentifier().isBlank()
//                 || req.getMatKhau() == null || req.getMatKhau().isBlank()) {
//             throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Thiếu thông tin đăng nhập");
//         }

//         NguoiDung user = getByIdentifier(req.getIdentifier().trim());
//         if (!passwordEncoder.matches(req.getMatKhau(), user.getMatKhau())) {
//             throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Sai tên đăng nhập/email hoặc mật khẩu");
//         }

//         String token = jwtTokenProvider.generateToken(user);
//         return new AuthResponse(token, toDTO(user));
//     }

//     @Override
// public String quenMatKhau(ForgotPasswordRequest req) {
//     if (req.getEmail() == null || req.getEmail().isBlank()) {
//         throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Email không được để trống");
//     }
//     NguoiDung user = nguoiDungRepository.findByEmail(req.getEmail().trim())
//             .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Email không tồn tại"));

//     // Tạo OTP 6 số
//     String otp = randomOTP();
//     user.setMaXacThuc(otp); // dùng maXacThuc hiện có
//     nguoiDungRepository.save(user);

//     // Gửi email OTP
//     SimpleMailMessage message = new SimpleMailMessage();
//     message.setTo(user.getEmail());
//     message.setSubject("Mã OTP khôi phục mật khẩu");
//     message.setText("Mã OTP của bạn là: " + otp + "\nHạn sử dụng: 5 phút.");
//     mailSender.send(message);

//     return "OTP đã được gửi tới email của bạn";
// }

//     @Override
// public String datLaiMatKhau(ResetPasswordRequest req) {
//     if (req.getEmail() == null || req.getEmail().isBlank()
//             || req.getOtp() == null || req.getOtp().isBlank()
//             || req.getMatKhauMoi() == null || req.getMatKhauMoi().isBlank()) {
//         throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Thiếu thông tin");
//     }

//     NguoiDung user = nguoiDungRepository.findByEmail(req.getEmail().trim())
//             .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Email không tồn tại"));

//     // Chỉ kiểm tra maXacThuc, bỏ otpExpiry vì entity chưa có
//     if (user.getMaXacThuc() == null || !user.getMaXacThuc().equals(req.getOtp().trim())) {
//         throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "OTP không hợp lệ");
//     }

//     user.setMatKhau(passwordEncoder.encode(req.getMatKhauMoi()));
//     user.setMaXacThuc(null); // xóa OTP sau khi dùng
//     nguoiDungRepository.save(user);

//     return "Đặt lại mật khẩu thành công";
// }

//     @Override
//     public NguoiDungDTO me(String bearerToken) {
//         if (bearerToken == null || !bearerToken.startsWith("Bearer ")) {
//             throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Thiếu token");
//         }
//         String token = bearerToken.substring(7);
//         if (!jwtTokenProvider.validate(token)) {
//             throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Token không hợp lệ");
//         }
//         String email = jwtTokenProvider.getEmailFromToken(token);
//         NguoiDung user = nguoiDungRepository.findByEmail(email)
//                 .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Không tìm thấy người dùng"));
//         return toDTO(user);
//     }

//     @Override
//     public NguoiDung findByEmail(String email) {
//         return nguoiDungRepository.findByEmail(email).orElse(null);
//     }
// }
