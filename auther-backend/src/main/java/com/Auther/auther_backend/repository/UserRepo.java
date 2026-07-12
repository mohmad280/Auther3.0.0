package com.Auther.auther_backend.repository;

import com.Auther.auther_backend.entity.User;
import com.Auther.auther_backend.enums.Status;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface UserRepo extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
    Boolean existsByEmail(String email);

    List<User> findByStatus(Status status);
}
