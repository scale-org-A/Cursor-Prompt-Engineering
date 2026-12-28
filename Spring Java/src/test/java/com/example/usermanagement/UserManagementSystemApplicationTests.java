package com.example.usermanagement;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;

/**
 * Main application test class
 * 
 * @SpringBootTest - Loads the complete application context
 * @ActiveProfiles - Uses test profile for testing
 */
@SpringBootTest
@ActiveProfiles("test")
class UserManagementSystemApplicationTests {

    @Test
    void contextLoads() {
        // This test verifies that the Spring application context loads successfully
    }
}
