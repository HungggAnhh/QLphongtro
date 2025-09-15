// src/main/java/com/Nhom2/Room_management_project/config/StaticResourceConfig.java
package com.Nhom2.Room_management_project.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class StaticResourceConfig implements WebMvcConfigurer {

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        // Nếu bạn lưu file vào thư mục "uploads" ngay cạnh jar (thư mục làm việc)
        registry.addResourceHandler("/uploads/**")
                .addResourceLocations("file:uploads/");
        // Nếu bạn có đường dẫn tuyệt đối khác, sửa lại "file:/absolute/path/to/uploads/"
    }
}
