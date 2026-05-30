package com.ticketing.backend.dto;

import com.ticketing.backend.model.enums.Priority;
import lombok.Data;

@Data
public class TicketRequest {
    private String subject;
    private String description;
    private Priority priority;
}
