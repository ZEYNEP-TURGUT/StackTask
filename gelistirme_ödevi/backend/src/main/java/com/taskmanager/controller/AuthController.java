package com.taskmanager.controller;

import com.taskmanager.dto.AuthResponseDTO;
import com.taskmanager.dto.LoginDTO;
import com.taskmanager.dto.RegisterDTO;
import com.taskmanager.dto.UpdatePasswordDTO;
import com.taskmanager.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@Slf4j
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:5173", "http://127.0.0.1:3000", "http://127.0.0.1:5173"})
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<AuthResponseDTO> register(@Valid @RequestBody RegisterDTO registerDTO) {
        log.debug("POST /api/auth/register - Registering user: {}", registerDTO.getEmail());
        
        AuthResponseDTO response = authService.register(registerDTO);
        
        if (response.isSuccess()) {
            return ResponseEntity.status(HttpStatus.CREATED).body(response);
        } else {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
        }
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponseDTO> login(@Valid @RequestBody LoginDTO loginDTO) {
        log.debug("POST /api/auth/login - Login attempt for: {}", loginDTO.getEmail());
        
        AuthResponseDTO response = authService.login(loginDTO);
        
        if (response.isSuccess()) {
            return ResponseEntity.ok(response);
        } else {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);
        }
    }

    @PutMapping("/password")
    public ResponseEntity<AuthResponseDTO> updatePassword(
            @RequestParam Long userId,
            @Valid @RequestBody UpdatePasswordDTO updatePasswordDTO) {
        log.debug("PUT /api/auth/password - Updating password for userId: {}", userId);
        
        AuthResponseDTO response = authService.updatePassword(userId, updatePasswordDTO);
        
        if (response.isSuccess()) {
            return ResponseEntity.ok(response);
        } else {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
        }
    }
}

