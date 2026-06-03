package com.microfinance.backend.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Autowired(required = false)
    private JavaMailSender mailSender;

    public void sendVerificationEmail(String recipientEmail, String username, String token) {
        String verificationUrl = "http://localhost:8080/api/auth/verify-email?token=" + token;
        String subject = "Verify Your Account - MicroFinance Manager";
        String messageText = "Dear " + username + ",\n\n"
                + "Thank you for registering on MicroFinance Manager!\n"
                + "Please click the link below to verify your email and activate your account:\n\n"
                + verificationUrl + "\n\n"
                + "Best regards,\n"
                + "MicroFinance Management System Team";

        printConsoleBox("VERIFICATION EMAIL DISPATCH", recipientEmail, "Verify Link: " + verificationUrl);
        sendEmail(recipientEmail, subject, messageText);
    }

    public void sendUsernameRecoveryEmail(String recipientEmail, String username) {
        String subject = "Recover Username - MicroFinance Manager";
        String messageText = "Dear User,\n\n"
                + "You requested to recover your username for MicroFinance Manager.\n"
                + "Your registered username is: " + username + "\n\n"
                + "Please log in using this username.\n\n"
                + "Best regards,\n"
                + "MicroFinance Management System Team";

        printConsoleBox("USERNAME RECOVERY", recipientEmail, "Username: " + username);
        sendEmail(recipientEmail, subject, messageText);
    }

    public void sendPasswordResetEmail(String recipientEmail, String username, String token) {
        String resetUrl = "http://localhost:5173/reset-password?token=" + token;
        String subject = "Reset Password - MicroFinance Manager";
        String messageText = "Dear " + username + ",\n\n"
                + "You requested to reset your password for MicroFinance Manager.\n"
                + "Please click the link below to set a new password:\n\n"
                + resetUrl + "\n\n"
                + "This link will expire in 1 hour.\n\n"
                + "Best regards,\n"
                + "MicroFinance Management System Team";

        printConsoleBox("PASSWORD RESET", recipientEmail, "Reset Link: " + resetUrl);
        sendEmail(recipientEmail, subject, messageText);
    }

    private void sendEmail(String to, String subject, String body) {
        if (mailSender != null) {
            try {
                SimpleMailMessage message = new SimpleMailMessage();
                message.setTo(to);
                message.setSubject(subject);
                message.setText(body);
                mailSender.send(message);
                System.out.println("✓ Email successfully sent to " + to);
            } catch (Exception e) {
                System.out.println("⚠ SMTP Server connection failed (" + e.getMessage() + "). Console logging fallback triggered.");
            }
        }
    }

    private void printConsoleBox(String title, String to, String detail) {
        System.out.println("\n==========================================================================");
        System.out.println("📬 SIMULATED " + title + " TO: " + to);
        System.out.println("Details: " + detail);
        System.out.println("==========================================================================\n");
    }
}
