package com.Auther.auther_backend.controller;

import com.Auther.auther_backend.entity.RegistrationSettings;
import com.Auther.auther_backend.repository.RegistrationSettingsRepo;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;

@RestController
@RequestMapping("/api/registration-settings")
@RequiredArgsConstructor
public class RegistrationSettingsController {

    private final RegistrationSettingsRepo repo;

    @GetMapping
    public ResponseEntity<RegistrationSettings> getSettings() {
        RegistrationSettings settings = repo.findById(1L).orElseGet(() -> {
            RegistrationSettings def = new RegistrationSettings();
            def.setId(1L);
            def.setMessage("فتح باب التسجيل");
            def.setStartDate(null);
            def.setEndDate(null);
            return def;
        });
        return ResponseEntity.ok(settings);
    }

    @PutMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<RegistrationSettings> saveSettings(@RequestBody RegistrationSettings body) {
        body.setId(1L);
        return ResponseEntity.ok(repo.save(body));
    }
}
