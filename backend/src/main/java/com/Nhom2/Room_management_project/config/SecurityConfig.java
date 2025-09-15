package com.Nhom2.Room_management_project.config;

import java.util.List;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import com.Nhom2.Room_management_project.security.JwtAuthenticationFilter;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    // Inject JWT filter nếu bạn đã tạo nó
    private final JwtAuthenticationFilter jwtAuthenticationFilter;

    public SecurityConfig(JwtAuthenticationFilter jwtAuthenticationFilter) {
        this.jwtAuthenticationFilter = jwtAuthenticationFilter;
    }

    // ✅ Cấu hình bảo mật Spring Security
    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
            .cors(cors -> cors.configurationSource(corsConfigurationSource()))
            .csrf(csrf -> csrf.disable())
            .sessionManagement(sess -> sess.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(auth -> auth
                .requestMatchers(
                    "/api/nguoi-dung/dang-ky",
                    "/api/nguoi-dung/dang-nhap",
                    "/api/nguoi-dung/quen-mat-khau",
                    "/api/nguoi-dung/dat-lai-mat-khau",
                    "/api/bai-dang/**",    // ✅ Cho phép xem bài đăng
                    "/api/phong-tro/**",   // ✅ Cho phép lấy phòng trọ
                    "/api/khach-tro/**", // ✅ Cho phép lấy khách trọ
                    "/api/dich-vu/**",
                    "/api/dich-vu-phong/**",
                    "/api/hd-dien/**",
                    "/api/hd-nuoc/**",
                    "/api/nguoi-dung/**",
                    "/api/thiet-bi/**",
                    "/api/thiet-bi-phong/**",
                    "/api/khu/**",
                    "/api/hop-dong-thue/**",
                    "/api/hoa-don/**",
                    "/api/tai-khoan/**",
                    "/api/thanh-toan/**",
                    "/error",
                    "/",                  // ✅ cho phép vào trang chủ
        "/index.html",        // ✅ cho phép vào React entry point
        "/static/**",         // ✅ static resources build từ React
        "/assets/**",         // ✅ nếu React Vite build assets
        "/uploads/**"         // ✅ nếu có upload ảnh
                ).permitAll()
                .anyRequest().authenticated()
            );

        // Thêm JWT filter trước khi xử lý UsernamePasswordAuthenticationFilter
        http.addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    // ✅ Cấu hình CORS cho phép frontend kết nối
    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration config = new CorsConfiguration();
        config.setAllowedOrigins(List.of("http://localhost:5173")); // Nếu React chạy port khác thì đổi
        config.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS"));
        config.setAllowedHeaders(List.of("*"));
        config.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);
        return source;
    }

    // ✅ BCrypt để mã hóa mật khẩu
    @Bean
    public BCryptPasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}