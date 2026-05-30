package com.ticketing.backend.controller;

import com.ticketing.backend.dto.CommentRequest;
import com.ticketing.backend.dto.CommentResponse;
import com.ticketing.backend.model.Comment;
import com.ticketing.backend.model.Ticket;
import com.ticketing.backend.model.User;
import com.ticketing.backend.model.enums.Role;
import com.ticketing.backend.repository.CommentRepository;
import com.ticketing.backend.repository.TicketRepository;
import com.ticketing.backend.security.CustomUserDetails;
import com.ticketing.backend.service.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/tickets/{ticketId}/comments")
@RequiredArgsConstructor
public class CommentController {

    private final CommentRepository commentRepository;
    private final TicketRepository ticketRepository;
    private final NotificationService notificationService;

    @GetMapping
    public ResponseEntity<?> getComments(@PathVariable Long ticketId, Authentication authentication) {
        CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();
        User currentUser = userDetails.getUser();

        Ticket ticket = ticketRepository.findById(ticketId).orElseThrow();

        // Access check
        if (currentUser.getRole() == Role.USER && !ticket.getCreatedBy().getId().equals(currentUser.getId())) {
            return ResponseEntity.status(403).body("You do not have permission to view comments for this ticket.");
        }

        List<CommentResponse> responses = commentRepository.findByTicketOrderByCreatedAtAsc(ticket)
                .stream()
                .map(c -> CommentResponse.builder()
                        .id(c.getId())
                        .message(c.getMessage())
                        .userName(c.getUser().getName())
                        .userRole(c.getUser().getRole().name())
                        .createdAt(c.getCreatedAt())
                        .build())
                .collect(Collectors.toList());

        return ResponseEntity.ok(responses);
    }

    @PostMapping
    public ResponseEntity<?> addComment(@PathVariable Long ticketId, @RequestBody CommentRequest request, Authentication authentication) {
        CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();
        User user = userDetails.getUser();

        Ticket ticket = ticketRepository.findById(ticketId).orElseThrow();

        // Access check
        if (user.getRole() == Role.USER && !ticket.getCreatedBy().getId().equals(user.getId())) {
            return ResponseEntity.status(403).body("You do not have permission to add comments to this ticket.");
        }

        Comment comment = new Comment();
        comment.setTicket(ticket);
        comment.setUser(user);
        comment.setMessage(request.getMessage());

        commentRepository.save(comment);

        // Notify the relevant party
        if (user.getId().equals(ticket.getCreatedBy().getId()) && ticket.getAssignedTo() != null) {
            // Creator commented, notify assigned agent
            notificationService.createNotification(ticket.getAssignedTo(), "New Comment on Ticket #" + ticket.getId(), user.getName() + " added a comment");
        } else if (!user.getId().equals(ticket.getCreatedBy().getId())) {
            // Agent/Admin commented, notify creator
            notificationService.createNotification(ticket.getCreatedBy(), "New Comment on Ticket #" + ticket.getId(), user.getName() + " added a comment");
        }

        return ResponseEntity.ok("Comment added");
    }
}
