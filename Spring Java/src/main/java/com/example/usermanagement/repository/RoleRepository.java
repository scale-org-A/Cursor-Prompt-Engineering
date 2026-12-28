package com.example.usermanagement.repository;

import com.example.usermanagement.entity.Role;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * Repository interface for Role entity
 * 
 * @Repository - Marks this interface as a repository component
 * Extends JpaRepository for basic CRUD operations
 */
@Repository
public interface RoleRepository extends JpaRepository<Role, Long> {
    
    /**
     * Find role by name
     * @param name the role name to search for
     * @return Optional containing the role if found
     */
    Optional<Role> findByName(com.example.usermanagement.entity.ERole name);
}
