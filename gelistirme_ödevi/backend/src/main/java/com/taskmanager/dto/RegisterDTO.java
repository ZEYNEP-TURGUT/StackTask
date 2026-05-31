package com.taskmanager.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class RegisterDTO {
    
    @NotBlank(message = "İsim gereklidir")
    @Size(min = 2, max = 100, message = "İsim 2-100 karakter arasında olmalıdır")
    private String name;

    @NotBlank(message = "E-posta gereklidir")
    @Email(message = "Geçerli bir e-posta adresi giriniz")
    @Size(max = 100, message = "E-posta maksimum 100 karakter olabilir")
    private String email;

    @NotBlank(message = "Şifre gereklidir")
    @Size(min = 6, message = "Şifre en az 6 karakter olmalıdır")
    private String password;
}

