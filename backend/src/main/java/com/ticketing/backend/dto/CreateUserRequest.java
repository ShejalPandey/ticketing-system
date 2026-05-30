package com.ticketing.backend.dto;

import com.ticketing.backend.model.enums.Role;
import lombok.Data;

@Data
public class CreateUserRequest {
    private String name;
    private String email;
    private String password;
    private Role role;
}
