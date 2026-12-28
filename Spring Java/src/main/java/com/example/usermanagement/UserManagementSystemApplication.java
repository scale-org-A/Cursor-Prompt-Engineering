package com.example.usermanagement;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.config.EnableJpaAuditing;

/**
 * Main application class for User Management System
 * 
 * @SpringBootApplication - Enables auto-configuration, component scanning, and configuration properties
 * @EnableJpaAuditing - Enables JPA auditing for created/updated timestamps
 */
@SpringBootApplication
@EnableJpaAuditing
public class UserManagementSystemApplication {

    public static void main(String[] args) {
        SpringApplication.run(UserManagementSystemApplication.class, args);
    }
}
