package com.Auther.auther_backend.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "registration_settings")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class RegistrationSettings {

    @Id
    private Long id = 1L;

    private String message;

    private LocalDateTime startDate;

    private LocalDateTime endDate;
}
