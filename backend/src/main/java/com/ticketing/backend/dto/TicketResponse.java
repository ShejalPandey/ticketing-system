package com.ticketing.backend.dto;

import com.ticketing.backend.model.enums.Priority;
import com.ticketing.backend.model.enums.TicketStatus;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
public class TicketResponse {
    private Long id;
    private String subject;
    private String description;
    private Priority priority;
    private TicketStatus status;
    private String createdBy;
    private String assignedTo;
    private Integer rating;
    private String feedback;
    private List<AttachmentResponse> attachments;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
