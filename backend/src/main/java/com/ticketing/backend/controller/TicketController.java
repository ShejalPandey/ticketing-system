package com.ticketing.backend.controller;

import com.ticketing.backend.dto.AttachmentResponse;
import com.ticketing.backend.dto.TicketRequest;
import com.ticketing.backend.dto.TicketResponse;
import com.ticketing.backend.model.Ticket;
import com.ticketing.backend.model.User;
import com.ticketing.backend.model.enums.Role;
import com.ticketing.backend.model.enums.TicketStatus;
import com.ticketing.backend.repository.AttachmentRepository;
import com.ticketing.backend.repository.TicketRepository;
import com.ticketing.backend.repository.UserRepository;
import com.ticketing.backend.security.CustomUserDetails;
import com.ticketing.backend.service.EmailService;
import com.ticketing.backend.service.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/tickets")
@RequiredArgsConstructor
public class TicketController {

    private final TicketRepository ticketRepository;
    private final UserRepository userRepository;
    private final EmailService emailService;
    private final NotificationService notificationService;
    private final AttachmentRepository attachmentRepository;

    @PostMapping
    public ResponseEntity<TicketResponse> createTicket(@RequestBody TicketRequest request, Authentication authentication) {
        CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();
        User currentUser = userDetails.getUser();

        Ticket ticket = new Ticket();
        ticket.setSubject(request.getSubject());
        ticket.setDescription(request.getDescription());
        ticket.setPriority(request.getPriority());
        ticket.setStatus(TicketStatus.OPEN);
        ticket.setCreatedBy(currentUser);

        Ticket savedTicket = ticketRepository.save(ticket);
        
        // Send email
        emailService.sendTicketCreationEmail(currentUser.getEmail(), savedTicket.getId(), savedTicket.getSubject());
        
        // In-app notification
        notificationService.createNotification(currentUser, "Ticket Raised: " + savedTicket.getSubject(), "You have successfully raised one ticket");
        notificationService.notifyAdmins("New Ticket Raised: #" + savedTicket.getId(), "By " + currentUser.getName());
        notificationService.notifyAgents("New Ticket Raised: #" + savedTicket.getId(), "By " + currentUser.getName());

        return ResponseEntity.ok(mapToResponse(savedTicket));
    }

    @GetMapping
    public ResponseEntity<List<TicketResponse>> getTickets(Authentication authentication) {
        CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();
        User currentUser = userDetails.getUser();

        List<Ticket> tickets;
        if (currentUser.getRole() == Role.ADMIN || currentUser.getRole() == Role.SUPPORT_AGENT) {
            tickets = ticketRepository.findAll();
        } else {
            tickets = ticketRepository.findByCreatedBy(currentUser);
        }

        List<TicketResponse> responses = tickets.stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());

        return ResponseEntity.ok(responses);
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<?> updateStatus(@PathVariable Long id, @RequestParam TicketStatus status, Authentication authentication) {
        CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();
        User currentUser = userDetails.getUser();

        Ticket ticket = ticketRepository.findById(id).orElseThrow();

        // Access check
        if (currentUser.getRole() == Role.USER && !ticket.getCreatedBy().getId().equals(currentUser.getId())) {
            return ResponseEntity.status(403).body("You don't have permission to update this ticket.");
        }

        ticket.setStatus(status);
        ticketRepository.save(ticket);
        
        // Send email and in-app notification
        if (status == TicketStatus.CLOSED) {
            notificationService.notifyAdmins("Ticket Closed: #" + ticket.getId(), "By " + currentUser.getName());
            if (currentUser.getRole() == Role.USER) {
                notificationService.notifyAgents("Ticket Closed by User: #" + ticket.getId(), "By " + currentUser.getName());
            } else {
                notificationService.createNotification(ticket.getCreatedBy(), "Ticket Closed: #" + ticket.getId(), "Your issue is resolved");
            }
        } else {
            if (!ticket.getCreatedBy().getId().equals(currentUser.getId())) {
                emailService.sendTicketStatusUpdateEmail(ticket.getCreatedBy().getEmail(), ticket.getId(), status.name());
                notificationService.createNotification(ticket.getCreatedBy(), "Ticket Status Updated: #" + ticket.getId(), "Status is now " + status.name().replace('_', ' ') + " • System");
            } else if (ticket.getAssignedTo() != null) {
                notificationService.createNotification(ticket.getAssignedTo(), "Ticket Status Updated: #" + ticket.getId(), "Status changed to " + status.name().replace('_', ' ') + " by " + currentUser.getName());
            }
        }

        return ResponseEntity.ok("Status updated successfully");
    }

    @PutMapping("/{id}/assign")
    @PreAuthorize("hasRole('ADMIN') or hasRole('SUPPORT_AGENT')")
    public ResponseEntity<?> assignTicket(@PathVariable Long id, @RequestParam Long agentId) {
        Ticket ticket = ticketRepository.findById(id).orElseThrow();
        User agent = userRepository.findById(agentId).orElseThrow();

        if (agent.getRole() != Role.SUPPORT_AGENT && agent.getRole() != Role.ADMIN) {
            return ResponseEntity.badRequest().body("Assigned user must be an agent or admin.");
        }

        ticket.setAssignedTo(agent);
        ticketRepository.save(ticket);

        // Send email notification on assignment
        emailService.sendTicketAssignmentEmail(agent.getEmail(), ticket.getId(), ticket.getSubject(), agent.getName());
        
        // In-app notification
        notificationService.createNotification(agent, "Ticket Assigned to You: #" + ticket.getId(), "Just now • System");

        return ResponseEntity.ok("Ticket assigned successfully");
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getTicketById(@PathVariable Long id, Authentication authentication) {
        CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();
        User currentUser = userDetails.getUser();

        Ticket ticket = ticketRepository.findById(id).orElseThrow();

        // Access check
        if (currentUser.getRole() == Role.USER && !ticket.getCreatedBy().getId().equals(currentUser.getId())) {
            return ResponseEntity.status(403).body("You do not have permission to view this ticket.");
        }

        return ResponseEntity.ok(mapToResponse(ticket));
    }

    @PostMapping("/{id}/rate")
    public ResponseEntity<?> rateTicket(@PathVariable Long id, @RequestBody com.ticketing.backend.dto.RatingRequest request, Authentication authentication) {
        CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();
        User currentUser = userDetails.getUser();

        Ticket ticket = ticketRepository.findById(id).orElseThrow();

        if (!ticket.getCreatedBy().getId().equals(currentUser.getId())) {
            return ResponseEntity.status(403).body("You can only rate your own tickets.");
        }

        if (ticket.getStatus() != TicketStatus.RESOLVED && ticket.getStatus() != TicketStatus.CLOSED) {
            return ResponseEntity.badRequest().body("You can only rate resolved or closed tickets.");
        }

        ticket.setRating(request.getRating());
        ticket.setFeedback(request.getFeedback());
        ticketRepository.save(ticket);

        return ResponseEntity.ok("Rating submitted successfully");
    }

    private TicketResponse mapToResponse(Ticket ticket) {
        List<AttachmentResponse> attachments = attachmentRepository.findAll().stream()
                .filter(a -> a.getTicket().getId().equals(ticket.getId()))
                .map(a -> AttachmentResponse.builder()
                        .id(a.getId())
                        .fileName(a.getFileName())
                        .downloadUrl("/api/attachments/" + a.getId())
                        .uploadedBy(a.getUploadedBy().getName())
                        .createdAt(a.getCreatedAt())
                        .build())
                .collect(Collectors.toList());

        return TicketResponse.builder()
                .id(ticket.getId())
                .subject(ticket.getSubject())
                .description(ticket.getDescription())
                .priority(ticket.getPriority())
                .status(ticket.getStatus())
                .createdBy(ticket.getCreatedBy().getName())
                .assignedTo(ticket.getAssignedTo() != null ? ticket.getAssignedTo().getName() : null)
                .rating(ticket.getRating())
                .feedback(ticket.getFeedback())
                .attachments(attachments)
                .createdAt(ticket.getCreatedAt())
                .updatedAt(ticket.getUpdatedAt())
                .build();
    }
}
