package com.ticketing.backend.dto;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Builder
public class CommentResponse {
    private Long id;
    private String message;
    private String userName;
    private String userRole;
    private LocalDateTime createdAt;
}
