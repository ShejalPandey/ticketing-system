package com.ticketing.backend.service;

import lombok.RequiredArgsConstructor;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class EmailService {

    private final JavaMailSender mailSender;

    @Async("taskExecutor")
    public void sendTicketCreationEmail(String to, Long ticketId, String subject) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom("support@ticketing.com");
        message.setTo(to);
        message.setSubject("Ticket Created: #" + ticketId);
        message.setText("Your ticket '" + subject + "' has been successfully created. Our support team will review it shortly.");
        
        try {
            mailSender.send(message);
            System.out.println("Email sent to " + to);
        } catch (Exception e) {
            System.err.println("Failed to send email: " + e.getMessage());
        }
    }

    @Async("taskExecutor")
    public void sendTicketStatusUpdateEmail(String to, Long ticketId, String newStatus) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom("support@ticketing.com");
        message.setTo(to);
        message.setSubject("Ticket Status Updated: #" + ticketId);
        message.setText("The status of your ticket #" + ticketId + " has been updated to: " + newStatus + ".");
        
        try {
            mailSender.send(message);
        } catch (Exception e) {
            System.err.println("Failed to send email: " + e.getMessage());
        }
    }

    @Async("taskExecutor")
    public void sendTicketAssignmentEmail(String to, Long ticketId, String subject, String agentName) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom("support@ticketing.com");
        message.setTo(to);
        message.setSubject("Ticket Assigned to You: #" + ticketId);
        message.setText("Hello " + agentName + ",\n\nTicket #" + ticketId + " ('" + subject + "') has been assigned to you. Please check your dashboard for details.");
        
        try {
            mailSender.send(message);
            System.out.println("Assignment email sent to " + to);
        } catch (Exception e) {
            System.err.println("Failed to send assignment email: " + e.getMessage());
        }
    }
}
