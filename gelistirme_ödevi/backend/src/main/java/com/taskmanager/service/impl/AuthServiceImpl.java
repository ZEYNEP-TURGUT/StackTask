package com.taskmanager.service.impl;

import com.taskmanager.dto.AuthResponseDTO;
import com.taskmanager.dto.LoginDTO;
import com.taskmanager.dto.RegisterDTO;
import com.taskmanager.dto.UpdatePasswordDTO;
import com.taskmanager.entity.User;
import com.taskmanager.repository.UserRepository;
import com.taskmanager.service.AuthService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Slf4j
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    @Transactional
    public AuthResponseDTO register(RegisterDTO registerDTO) {
        log.debug("Registering new user with email: {}", registerDTO.getEmail());

        // E-posta kontrolü
        if (userRepository.existsByEmail(registerDTO.getEmail())) {
            log.warn("Registration failed: Email already exists - {}", registerDTO.getEmail());
            return AuthResponseDTO.builder()
                    .success(false)
                    .message("Bu e-posta adresi zaten kullanılıyor.")
                    .build();
        }

        // Şifreyi şifrele
        String encryptedPassword = passwordEncoder.encode(registerDTO.getPassword());
        log.debug("Password encrypted successfully");

        // Yeni kullanıcı oluştur
        User user = User.builder()
                .name(registerDTO.getName())
                .email(registerDTO.getEmail())
                .password(encryptedPassword)
                .build();

        User savedUser = userRepository.save(user);
        log.info("User registered successfully with ID: {}", savedUser.getId());

        return AuthResponseDTO.builder()
                .userId(savedUser.getId())
                .name(savedUser.getName())
                .email(savedUser.getEmail())
                .message("Kayıt başarılı!")
                .success(true)
                .build();
    }

    @Override
    public AuthResponseDTO login(LoginDTO loginDTO) {
        log.debug("Login attempt for email: {}", loginDTO.getEmail());

        User user = userRepository.findByEmail(loginDTO.getEmail())
                .orElse(null);

        if (user == null) {
            log.warn("Login failed: User not found - {}", loginDTO.getEmail());
            return AuthResponseDTO.builder()
                    .success(false)
                    .message("E-posta veya şifre hatalı.")
                    .build();
        }

        // Şifre kontrolü
        if (!passwordEncoder.matches(loginDTO.getPassword(), user.getPassword())) {
            log.warn("Login failed: Invalid password for email - {}", loginDTO.getEmail());
            return AuthResponseDTO.builder()
                    .success(false)
                    .message("E-posta veya şifre hatalı.")
                    .build();
        }

        log.info("User logged in successfully: {}", user.getEmail());

        return AuthResponseDTO.builder()
                .userId(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .message("Giriş başarılı!")
                .success(true)
                .build();
    }

    @Override
    @Transactional
    public AuthResponseDTO updatePassword(Long userId, UpdatePasswordDTO updatePasswordDTO) {
        log.debug("Updating password for user ID: {}", userId);

        User user = userRepository.findById(userId)
                .orElse(null);

        if (user == null) {
            log.warn("Password update failed: User not found - ID: {}", userId);
            return AuthResponseDTO.builder()
                    .success(false)
                    .message("Kullanıcı bulunamadı.")
                    .build();
        }

        // Mevcut şifre kontrolü
        if (!passwordEncoder.matches(updatePasswordDTO.getCurrentPassword(), user.getPassword())) {
            log.warn("Password update failed: Invalid current password for user ID: {}", userId);
            return AuthResponseDTO.builder()
                    .success(false)
                    .message("Mevcut şifre hatalı.")
                    .build();
        }

        // Yeni şifreyi şifrele ve güncelle
        String encryptedNewPassword = passwordEncoder.encode(updatePasswordDTO.getNewPassword());
        user.setPassword(encryptedNewPassword);
        userRepository.save(user);

        log.info("Password updated successfully for user ID: {}", userId);

        return AuthResponseDTO.builder()
                .userId(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .message("Şifre başarıyla güncellendi!")
                .success(true)
                .build();
    }
}

