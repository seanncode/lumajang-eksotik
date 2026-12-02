package sean.lumajang_eksotik_backend.services;

import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import sean.lumajang_eksotik_backend.dto.LoginRequest;
import sean.lumajang_eksotik_backend.dto.LoginResponse;
import sean.lumajang_eksotik_backend.entity.Admin;
import sean.lumajang_eksotik_backend.repository.AdminRepository;
import sean.lumajang_eksotik_backend.security.JwtService;

@Service
public class AuthService {

    private final AdminRepository adminRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthService(AdminRepository adminRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService) {
        this.adminRepository = adminRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    public LoginResponse login(LoginRequest req) {
        Admin admin = adminRepository.findByUsername(req.username())
                .orElseThrow(() -> new BadCredentialsException("Username atau password salah"));

        if (!passwordEncoder.matches(req.password(), admin.getPassword())) {
            throw new BadCredentialsException("Username atau password salah");
        }

        return new LoginResponse(jwtService.generate(admin.getUsername()), admin.getUsername());
    }
}