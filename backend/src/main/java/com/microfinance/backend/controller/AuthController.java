package com.microfinance.backend.controller;

import com.microfinance.backend.entity.User;
import com.microfinance.backend.dto.request.LoginRequest;
import com.microfinance.backend.dto.request.RegisterRequest;
import com.microfinance.backend.dto.response.AuthResponse;
import com.microfinance.backend.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@Valid @RequestBody RegisterRequest request) {
        try {
            User registered = authService.register(request);
            return ResponseEntity.ok(Map.of("message", "Registration successful! Verification email sent.", "user", registered));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> loginUser(@Valid @RequestBody LoginRequest request) {
        try {
            AuthResponse response = authService.login(request);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            String msg = e.getMessage();
            if (msg != null && msg.startsWith("unverified:")) {
                String email = msg.substring(11);
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of(
                        "error", "Account is unverified. Please check your email.",
                        "email", email,
                        "unverified", true
                ));
            }
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("error", msg != null ? msg : "Authentication failed"));
        }
    }

    @GetMapping("/verify-email")
    public ResponseEntity<Void> verifyEmail(@RequestParam("token") String token) {
        boolean isVerified = authService.verifyEmail(token);
        if (isVerified) {
            // Redirect to React app login with verified=true flag
            return ResponseEntity.status(HttpStatus.FOUND)
                    .location(URI.create("http://localhost:5173/?verified=true"))
                    .build();
        } else {
            // Redirect to React app login with error verified=false
            return ResponseEntity.status(HttpStatus.FOUND)
                    .location(URI.create("http://localhost:5173/?verified=false"))
                    .build();
        }
    }

    @PostMapping("/forgot-username")
    public ResponseEntity<?> forgotUsername(@RequestBody Map<String, String> payload) {
        String email = payload.get("email");
        if (email == null) {
            return ResponseEntity.badRequest().body(Map.of("error", "Email is required"));
        }
        try {
            authService.forgotUsername(email);
            return ResponseEntity.ok(Map.of("message", "Your username has been sent to your registered email ID."));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PostMapping("/forgot-password")
    public ResponseEntity<?> forgotPassword(@RequestBody Map<String, String> payload) {
        String email = payload.get("email");
        if (email == null) {
            return ResponseEntity.badRequest().body(Map.of("error", "Email is required"));
        }
        try {
            authService.forgotPassword(email);
            return ResponseEntity.ok(Map.of("message", "A password reset link has been sent to your registered email ID."));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PostMapping("/reset-password")
    public ResponseEntity<?> resetPassword(@RequestBody Map<String, String> payload) {
        String token = payload.get("token");
        String password = payload.get("password");

        if (token == null || password == null) {
            return ResponseEntity.badRequest().body(Map.of("error", "Token and new password are required"));
        }
        try {
            boolean success = authService.resetPassword(token, password);
            if (success) {
                return ResponseEntity.ok(Map.of("message", "Password reset successful! You can now log in."));
            } else {
                return ResponseEntity.badRequest().body(Map.of("error", "Invalid or expired reset token."));
            }
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
}
