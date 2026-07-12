package com.Auther.auther_backend.repository;

import com.Auther.auther_backend.entity.RegistrationSettings;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RegistrationSettingsRepo extends JpaRepository<RegistrationSettings, Long> {
}
