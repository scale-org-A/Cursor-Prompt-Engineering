package com.example.usermanagement.repository;

import com.example.usermanagement.entity.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * Repository interface for User entity
 * 
 * @Repository - Marks this interface as a repository component
 * Extends JpaRepository for basic CRUD operations
 */
@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    
    /**
     * Find user by username
     * @param username the username to search for
     * @return Optional containing the user if found
     */
    Optional<User> findByUsername(String username);
    
    /**
     * Find user by email
     * @param email the email to search for
     * @return Optional containing the user if found
     */
    Optional<User> findByEmail(String email);
    
    /**
     * Check if username exists
     * @param username the username to check
     * @return true if username exists, false otherwise
     */
    Boolean existsByUsername(String username);
    
    /**
     * Check if email exists
     * @param email the email to check
     * @return true if email exists, false otherwise
     */
    Boolean existsByEmail(String email);
    
    /**
     * Find users by active status
     * @param isActive the active status to filter by
     * @param pageable pagination information
     * @return Page of users matching the criteria
     */
    Page<User> findByIsActive(Boolean isActive, Pageable pageable);
    
    /**
     * Search users by name (first name or last name)
     * @param firstName first name to search for
     * @param lastName last name to search for
     * @param pageable pagination information
     * @return Page of users matching the criteria
     */
    @Query("SELECT u FROM User u WHERE " +
           "(:firstName IS NULL OR LOWER(u.firstName) LIKE LOWER(CONCAT('%', :firstName, '%'))) AND " +
           "(:lastName IS NULL OR LOWER(u.lastName) LIKE LOWER(CONCAT('%', :lastName, '%')))")
    Page<User> findByNameContainingIgnoreCase(@Param("firstName") String firstName, 
                                            @Param("lastName") String lastName, 
                                            Pageable pageable);
}
