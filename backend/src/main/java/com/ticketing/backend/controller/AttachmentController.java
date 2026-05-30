package com.ticketing.backend.controller;

import com.ticketing.backend.dto.AttachmentResponse;
import com.ticketing.backend.model.Attachment;
import com.ticketing.backend.model.Ticket;
import com.ticketing.backend.model.User;
import com.ticketing.backend.model.enums.Role;
import com.ticketing.backend.repository.AttachmentRepository;
import com.ticketing.backend.repository.TicketRepository;
import com.ticketing.backend.security.CustomUserDetails;
import lombok.RequiredArgsConstructor;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.*;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class AttachmentController {

    private final AttachmentRepository attachmentRepository;
    private final TicketRepository ticketRepository;
    private final Path fileStorageLocation = Paths.get("uploads").toAbsolutePath().normalize();

    private void initStorage() {
        try {
            Files.createDirectories(this.fileStorageLocation);
        } catch (Exception ex) {
            throw new RuntimeException("Could not create the directory where the uploaded files will be stored.", ex);
        }
    }

    @PostMapping("/tickets/{ticketId}/attachments")
    public ResponseEntity<?> uploadAttachment(
            @PathVariable Long ticketId,
            @RequestParam("file") MultipartFile file,
            Authentication authentication
    ) {
        initStorage();
        CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();
        User currentUser = userDetails.getUser();

        Ticket ticket = ticketRepository.findById(ticketId).orElseThrow();

        // Access check
        if (currentUser.getRole() == Role.USER && !ticket.getCreatedBy().getId().equals(currentUser.getId())) {
            return ResponseEntity.status(403).body("You do not have permission to attach files to this ticket.");
        }

        try {
            String originalFileName = file.getOriginalFilename();
            if (originalFileName == null || originalFileName.contains("..")) {
                return ResponseEntity.badRequest().body("Filename contains invalid path sequence.");
            }

            // Generate unique file name to avoid collisions
            String fileName = UUID.randomUUID().toString() + "_" + originalFileName;
            Path targetLocation = this.fileStorageLocation.resolve(fileName);
            Files.copy(file.getInputStream(), targetLocation, StandardCopyOption.REPLACE_EXISTING);

            Attachment attachment = Attachment.builder()
                    .ticket(ticket)
                    .fileName(originalFileName)
                    .filePath(fileName)
                    .uploadedBy(currentUser)
                    .build();

            Attachment saved = attachmentRepository.save(attachment);

            return ResponseEntity.ok(mapToResponse(saved));
        } catch (IOException ex) {
            return ResponseEntity.status(500).body("Could not store file. Please try again!");
        }
    }

    @GetMapping("/tickets/{ticketId}/attachments")
    public ResponseEntity<?> getAttachments(@PathVariable Long ticketId, Authentication authentication) {
        CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();
        User currentUser = userDetails.getUser();

        Ticket ticket = ticketRepository.findById(ticketId).orElseThrow();

        // Access check
        if (currentUser.getRole() == Role.USER && !ticket.getCreatedBy().getId().equals(currentUser.getId())) {
            return ResponseEntity.status(403).body("You do not have permission to view attachments of this ticket.");
        }

        List<Attachment> attachments = attachmentRepository.findAll().stream()
                .filter(a -> a.getTicket().getId().equals(ticketId))
                .collect(Collectors.toList());

        List<AttachmentResponse> responses = attachments.stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());

        return ResponseEntity.ok(responses);
    }

    @GetMapping("/attachments/{id}")
    public ResponseEntity<?> downloadAttachment(@PathVariable Long id, Authentication authentication) {
        CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();
        User currentUser = userDetails.getUser();

        Attachment attachment = attachmentRepository.findById(id).orElseThrow();
        Ticket ticket = attachment.getTicket();

        // Access check
        if (currentUser.getRole() == Role.USER && !ticket.getCreatedBy().getId().equals(currentUser.getId())) {
            return ResponseEntity.status(403).body("You do not have permission to download attachments of this ticket.");
        }

        try {
            Path filePath = this.fileStorageLocation.resolve(attachment.getFilePath()).normalize();
            Resource resource = new UrlResource(filePath.toUri());

            if (resource.exists()) {
                String contentType = "application/octet-stream";
                return ResponseEntity.ok()
                        .contentType(MediaType.parseMediaType(contentType))
                        .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + attachment.getFileName() + "\"")
                        .body(resource);
            } else {
                return ResponseEntity.status(404).body("File not found");
            }
        } catch (Exception ex) {
            return ResponseEntity.status(500).body("Could not download file.");
        }
    }

    private AttachmentResponse mapToResponse(Attachment attachment) {
        return AttachmentResponse.builder()
                .id(attachment.getId())
                .fileName(attachment.getFileName())
                .downloadUrl("/api/attachments/" + attachment.getId())
                .uploadedBy(attachment.getUploadedBy().getName())
                .createdAt(attachment.getCreatedAt())
                .build();
    }
}
