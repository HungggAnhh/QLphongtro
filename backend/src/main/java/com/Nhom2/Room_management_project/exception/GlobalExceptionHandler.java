// src/main/java/com/Nhom2/Room_management_project/exception/GlobalExceptionHandler.java
package com.Nhom2.Room_management_project.exception;

import java.util.LinkedHashMap;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.ErrorResponseException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.server.ResponseStatusException;

@RestControllerAdvice
public class GlobalExceptionHandler {

    private ResponseEntity<Map<String, Object>> json(HttpStatusCode status, String message) {
        Map<String, Object> body = new LinkedHashMap<>();
        body.put("status", status.value());
        // Nếu là HttpStatus thì lấy getReasonPhrase(), nếu không thì toString()
        body.put("error", (status instanceof HttpStatus hs) ? hs.getReasonPhrase() : status.toString());
        body.put("message", message);
        return ResponseEntity
                .status(status)
                .contentType(MediaType.APPLICATION_JSON)
                .body(body);
    }

    // Giữ nguyên mã lỗi & message khi bạn ném ResponseStatusException
    @ExceptionHandler(ResponseStatusException.class)
    public ResponseEntity<?> handleResponseStatusException(ResponseStatusException ex) {
        return json(ex.getStatusCode(), ex.getReason());
    }

    // Tương thích cả ErrorResponseException (Spring 6+ có thể dùng kiểu này)
    @ExceptionHandler(ErrorResponseException.class)
    public ResponseEntity<?> handleErrorResponseException(ErrorResponseException ex) {
        return json(ex.getStatusCode(), ex.getMessage());
    }

    // Validate body
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<?> handleValidation(MethodArgumentNotValidException ex) {
        String msg = ex.getBindingResult().getFieldErrors().stream()
                .findFirst()
                .map(e -> e.getField() + " " + e.getDefaultMessage())
                .orElse("Dữ liệu không hợp lệ");
        return json(HttpStatus.BAD_REQUEST, msg);
    }

    // Tất cả lỗi khác giữ 500 — nhưng KHÔNG đè các lỗi đã có status
    @ExceptionHandler(Exception.class)
    public ResponseEntity<?> handleAll(Exception ex) {
        return json(HttpStatus.INTERNAL_SERVER_ERROR, ex.getMessage());
    }
}
