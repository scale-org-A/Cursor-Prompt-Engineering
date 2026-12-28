package com.example.usermanagement.repository;

import com.example.usermanagement.entity.User;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.boot.test.autoconfigure.orm.jpa.TestEntityManager;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.test.context.ActiveProfiles;

import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;

/**
 * Repository test class for User entity
 * 
 * @DataJpaTest - Configures JPA tests with in-memory database
 * @ActiveProfiles - Uses test profile
 */
@DataJpaTest
@ActiveProfiles("test")
class UserRepositoryTest {

    @Autowired
    private TestEntityManager entityManager;

    @Autowired
    private UserRepository userRepository;

    private User testUser;

    @BeforeEach
    void setUp() {
        testUser = new User();
        testUser.setUsername("testuser");
        testUser.setEmail("test@example.com");
        testUser.setPassword("password123");
        testUser.setFirstName("Test");
        testUser.setLastName("User");
        testUser.setIsActive(true);
    }

    @Test
    void testFindByUsername() {
        // Given
        entityManager.persistAndFlush(testUser);

        // When
        Optional<User> found = userRepository.findByUsername("testuser");

        // Then
        assertThat(found).isPresent();
        assertThat(found.get().getUsername()).isEqualTo("testuser");
    }

    @Test
    void testFindByEmail() {
        // Given
        entityManager.persistAndFlush(testUser);

        // When
        Optional<User> found = userRepository.findByEmail("test@example.com");

        // Then
        assertThat(found).isPresent();
        assertThat(found.get().getEmail()).isEqualTo("test@example.com");
    }

    @Test
    void testExistsByUsername() {
        // Given
        entityManager.persistAndFlush(testUser);

        // When
        Boolean exists = userRepository.existsByUsername("testuser");

        // Then
        assertThat(exists).isTrue();
    }

    @Test
    void testExistsByEmail() {
        // Given
        entityManager.persistAndFlush(testUser);

        // When
        Boolean exists = userRepository.existsByEmail("test@example.com");

        // Then
        assertThat(exists).isTrue();
    }

    @Test
    void testFindByIsActive() {
        // Given
        User activeUser = new User();
        activeUser.setUsername("activeuser");
        activeUser.setEmail("active@example.com");
        activeUser.setPassword("password123");
        activeUser.setFirstName("Active");
        activeUser.setLastName("User");
        activeUser.setIsActive(true);

        User inactiveUser = new User();
        inactiveUser.setUsername("inactiveuser");
        inactiveUser.setEmail("inactive@example.com");
        inactiveUser.setPassword("password123");
        inactiveUser.setFirstName("Inactive");
        inactiveUser.setLastName("User");
        inactiveUser.setIsActive(false);

        entityManager.persistAndFlush(activeUser);
        entityManager.persistAndFlush(inactiveUser);

        // When
        Pageable pageable = PageRequest.of(0, 10);
        Page<User> activeUsers = userRepository.findByIsActive(true, pageable);

        // Then
        assertThat(activeUsers.getContent()).hasSize(1);
        assertThat(activeUsers.getContent().get(0).getIsActive()).isTrue();
    }

    @Test
    void testFindByNameContainingIgnoreCase() {
        // Given
        User user1 = new User();
        user1.setUsername("user1");
        user1.setEmail("user1@example.com");
        user1.setPassword("password123");
        user1.setFirstName("John");
        user1.setLastName("Doe");
        user1.setIsActive(true);

        User user2 = new User();
        user2.setUsername("user2");
        user2.setEmail("user2@example.com");
        user2.setPassword("password123");
        user2.setFirstName("Jane");
        user2.setLastName("Smith");
        user2.setIsActive(true);

        entityManager.persistAndFlush(user1);
        entityManager.persistAndFlush(user2);

        // When
        Pageable pageable = PageRequest.of(0, 10);
        Page<User> searchResults = userRepository.findByNameContainingIgnoreCase("John", null, pageable);

        // Then
        assertThat(searchResults.getContent()).hasSize(1);
        assertThat(searchResults.getContent().get(0).getFirstName()).isEqualTo("John");
    }
}
