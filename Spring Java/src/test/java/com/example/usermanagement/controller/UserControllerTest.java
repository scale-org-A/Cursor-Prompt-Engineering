package com.example.usermanagement.controller;

import com.example.usermanagement.dto.UserDto;
import com.example.usermanagement.service.UserService;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

/**
 * Controller test class for User REST endpoints
 * 
 * @WebMvcTest - Tests only the web layer
 */
@WebMvcTest(UserController.class)
class UserControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private UserService userService;

    @Autowired
    private ObjectMapper objectMapper;

    private UserDto testUserDto;

    @BeforeEach
    void setUp() {
        testUserDto = new UserDto();
        testUserDto.setId(1L);
        testUserDto.setUsername("testuser");
        testUserDto.setEmail("test@example.com");
        testUserDto.setPassword("password123");
        testUserDto.setFirstName("Test");
        testUserDto.setLastName("User");
        testUserDto.setIsActive(true);
    }

    @Test
    void testCreateUser() throws Exception {
        // Given
        when(userService.existsByUsername("testuser")).thenReturn(false);
        when(userService.existsByEmail("test@example.com")).thenReturn(false);
        when(userService.createUser(any(UserDto.class))).thenReturn(testUserDto);

        // When & Then
        mockMvc.perform(post("/users")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(testUserDto)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.username").value("testuser"))
                .andExpect(jsonPath("$.email").value("test@example.com"));
    }

    @Test
    void testCreateUserWithExistingUsername() throws Exception {
        // Given
        when(userService.existsByUsername("testuser")).thenReturn(true);

        // When & Then
        mockMvc.perform(post("/users")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(testUserDto)))
                .andExpect(status().isBadRequest());
    }

    @Test
    void testCreateUserWithExistingEmail() throws Exception {
        // Given
        when(userService.existsByUsername("testuser")).thenReturn(false);
        when(userService.existsByEmail("test@example.com")).thenReturn(true);

        // When & Then
        mockMvc.perform(post("/users")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(testUserDto)))
                .andExpect(status().isBadRequest());
    }

    @Test
    void testGetAllUsers() throws Exception {
        // Given
        List<UserDto> users = Arrays.asList(testUserDto);
        Page<UserDto> userPage = new PageImpl<>(users, PageRequest.of(0, 10), 1);
        when(userService.getAllUsers(any())).thenReturn(userPage);

        // When & Then
        mockMvc.perform(get("/users")
                .param("page", "0")
                .param("size", "10")
                .param("sortBy", "id")
                .param("sortDir", "asc"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content").isArray())
                .andExpect(jsonPath("$.content[0].username").value("testuser"));
    }

    @Test
    void testGetUserById() throws Exception {
        // Given
        when(userService.getUserById(1L)).thenReturn(Optional.of(testUserDto));

        // When & Then
        mockMvc.perform(get("/users/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.username").value("testuser"))
                .andExpect(jsonPath("$.email").value("test@example.com"));
    }

    @Test
    void testGetUserByIdNotFound() throws Exception {
        // Given
        when(userService.getUserById(1L)).thenReturn(Optional.empty());

        // When & Then
        mockMvc.perform(get("/users/1"))
                .andExpect(status().isNotFound());
    }

    @Test
    void testGetUserByUsername() throws Exception {
        // Given
        when(userService.getUserByUsername("testuser")).thenReturn(Optional.of(testUserDto));

        // When & Then
        mockMvc.perform(get("/users/username/testuser"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.username").value("testuser"));
    }

    @Test
    void testGetUserByUsernameNotFound() throws Exception {
        // Given
        when(userService.getUserByUsername("testuser")).thenReturn(Optional.empty());

        // When & Then
        mockMvc.perform(get("/users/username/testuser"))
                .andExpect(status().isNotFound());
    }

    @Test
    void testUpdateUser() throws Exception {
        // Given
        UserDto updatedUserDto = new UserDto();
        updatedUserDto.setUsername("updateduser");
        updatedUserDto.setEmail("updated@example.com");
        updatedUserDto.setFirstName("Updated");
        updatedUserDto.setLastName("User");
        updatedUserDto.setIsActive(true);

        when(userService.updateUser(1L, any(UserDto.class))).thenReturn(Optional.of(updatedUserDto));

        // When & Then
        mockMvc.perform(put("/users/1")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(updatedUserDto)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.username").value("updateduser"));
    }

    @Test
    void testUpdateUserNotFound() throws Exception {
        // Given
        when(userService.updateUser(1L, any(UserDto.class))).thenReturn(Optional.empty());

        // When & Then
        mockMvc.perform(put("/users/1")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(testUserDto)))
                .andExpect(status().isNotFound());
    }

    @Test
    void testDeleteUser() throws Exception {
        // Given
        when(userService.deleteUser(1L)).thenReturn(true);

        // When & Then
        mockMvc.perform(delete("/users/1"))
                .andExpect(status().isNoContent());
    }

    @Test
    void testDeleteUserNotFound() throws Exception {
        // Given
        when(userService.deleteUser(1L)).thenReturn(false);

        // When & Then
        mockMvc.perform(delete("/users/1"))
                .andExpect(status().isNotFound());
    }

    @Test
    void testSearchUsers() throws Exception {
        // Given
        List<UserDto> users = Arrays.asList(testUserDto);
        Page<UserDto> userPage = new PageImpl<>(users, PageRequest.of(0, 10), 1);
        when(userService.searchUsers("Test", null, any())).thenReturn(userPage);

        // When & Then
        mockMvc.perform(get("/users/search")
                .param("firstName", "Test")
                .param("page", "0")
                .param("size", "10"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content").isArray())
                .andExpect(jsonPath("$.content[0].firstName").value("Test"));
    }

    @Test
    void testGetActiveUsers() throws Exception {
        // Given
        List<UserDto> users = Arrays.asList(testUserDto);
        Page<UserDto> userPage = new PageImpl<>(users, PageRequest.of(0, 10), 1);
        when(userService.getActiveUsers(any())).thenReturn(userPage);

        // When & Then
        mockMvc.perform(get("/users/active")
                .param("page", "0")
                .param("size", "10"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content").isArray())
                .andExpect(jsonPath("$.content[0].isActive").value(true));
    }

    @Test
    void testCreateUserValidation() throws Exception {
        // Given
        UserDto invalidUserDto = new UserDto();
        invalidUserDto.setUsername(""); // Invalid: empty username
        invalidUserDto.setEmail("invalid-email"); // Invalid: malformed email
        invalidUserDto.setPassword("123"); // Invalid: too short password

        // When & Then
        mockMvc.perform(post("/users")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(invalidUserDto)))
                .andExpect(status().isBadRequest());
    }
}
