package com.fleetops.auth;
import com.fleetops.auth.dto.AuthResponse;
import com.fleetops.auth.dto.LoginRequest;
import com.fleetops.auth.dto.RegisterRequest;

public interface AuthService {
    AuthResponse login(LoginRequest request);
    AuthResponse register(RegisterRequest request);
    AuthResponse refreshToken(String refreshToken);
    void logout(String refreshToken);
}
