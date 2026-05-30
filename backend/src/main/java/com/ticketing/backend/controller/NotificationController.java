package com.ticketing.backend.controller;

import com.ticketing.backend.dto.NotificationResponse;
import com.ticketing.backend.model.Notification;
import com.ticketing.backend.model.User;
import com.ticketing.backend.repository.NotificationRepository;
import com.ticketing.backend.security.CustomUserDetails;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/notifications")
@RequiredArgsConstructor
public class NotificationController {

    private final NotificationRepository notificationRepository;

    @GetMapping
    public ResponseEntity<List<NotificationResponse>> getNotifications(Authentication authentication) {
        CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();
        User currentUser = userDetails.getUser();

        List<Notification> notifications = notificationRepository.findByUserOrderByCreatedAtDesc(currentUser);

        List<NotificationResponse> responses = notifications.stream().map(n -> NotificationResponse.builder()
                .id(n.getId())
                .title(n.getTitle())
                .subtitle(n.getSubtitle())
                .isRead(n.isRead())
                .build()).collect(Collectors.toList());

        return ResponseEntity.ok(responses);
    }

    @PutMapping("/{id}/read")
    public ResponseEntity<?> markAsRead(@PathVariable Long id, Authentication authentication) {
        CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();
        User currentUser = userDetails.getUser();

        Notification notification = notificationRepository.findById(id).orElseThrow();
        if (!notification.getUser().getId().equals(currentUser.getId())) {
            return ResponseEntity.status(403).body("Unauthorized");
        }

        notification.setRead(true);
        notificationRepository.save(notification);

        return ResponseEntity.ok("Marked as read");
    }

    @PutMapping("/read-all")
    public ResponseEntity<?> markAllAsRead(Authentication authentication) {
        CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();
        User currentUser = userDetails.getUser();

        List<Notification> notifications = notificationRepository.findByUserOrderByCreatedAtDesc(currentUser);
        for (Notification n : notifications) {
            n.setRead(true);
        }
        notificationRepository.saveAll(notifications);

        return ResponseEntity.ok("All marked as read");
    }
}
