package com.ticketing.backend;

import com.ticketing.backend.model.User;
import com.ticketing.backend.model.enums.Role;
import com.ticketing.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DatabaseSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        if (userRepository.count() == 0) {
            User admin = new User();
            admin.setName("Admin User");
            admin.setEmail("admin@example.com");
            admin.setPassword(passwordEncoder.encode("password123"));
            admin.setRole(Role.ADMIN);
            userRepository.save(admin);

            User agent = new User();
            agent.setName("Support Agent");
            agent.setEmail("agent@example.com");
            agent.setPassword(passwordEncoder.encode("password123"));
            agent.setRole(Role.SUPPORT_AGENT);
            userRepository.save(agent);

            User user = new User();
            user.setName("Regular User");
            user.setEmail("user@example.com");
            user.setPassword(passwordEncoder.encode("password123"));
            user.setRole(Role.USER);
            userRepository.save(user);

            System.out.println("Database seeded with Admin, Agent, and User.");
        }
    }
}
