package com.ticketing.backend.dto;

import lombok.Data;

@Data
public class RatingRequest {
    private Integer rating; // 1 to 5
    private String feedback;
}
