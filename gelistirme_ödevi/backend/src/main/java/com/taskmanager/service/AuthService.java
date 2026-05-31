package com.taskmanager.service;

import com.taskmanager.dto.AuthResponseDTO;
import com.taskmanager.dto.LoginDTO;
import com.taskmanager.dto.RegisterDTO;
import com.taskmanager.dto.UpdatePasswordDTO;

public interface AuthService {
    AuthResponseDTO register(RegisterDTO registerDTO);
    AuthResponseDTO login(LoginDTO loginDTO);
    AuthResponseDTO updatePassword(Long userId, UpdatePasswordDTO updatePasswordDTO);
}

