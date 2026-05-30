package com.ticketing.backend.service;

import com.ticketing.backend.model.Notification;
import com.ticketing.backend.model.User;
import com.ticketing.backend.model.enums.Role;
import com.ticketing.backend.repository.NotificationRepository;
import com.ticketing.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class NotificationService {
    
    private final NotificationRepository notificationRepository;
    private final UserRepository userRepository;
    
    public void createNotification(User user, String title, String subtitle) {
        if (user == null) return;
        Notification notif = Notification.builder()
                .user(user)
                .title(title)
                .subtitle(subtitle)
                .isRead(false)
                .build();
        notificationRepository.save(notif);
    }

    public void notifyAdmins(String title, String subtitle) {
        userRepository.findByRole(Role.ADMIN).forEach(admin -> createNotification(admin, title, subtitle));
    }

    public void notifyAgents(String title, String subtitle) {
        userRepository.findByRole(Role.SUPPORT_AGENT).forEach(agent -> createNotification(agent, title, subtitle));
    }
}
