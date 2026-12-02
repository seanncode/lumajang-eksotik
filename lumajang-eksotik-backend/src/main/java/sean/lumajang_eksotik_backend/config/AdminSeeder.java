
package sean.lumajang_eksotik_backend.config;

import sean.lumajang_eksotik_backend.entity.Admin;
import sean.lumajang_eksotik_backend.repository.AdminRepository;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class AdminSeeder {

    @Bean
    CommandLineRunner createAdmin(
            AdminRepository adminRepository,
            PasswordEncoder passwordEncoder) {

        return args -> {

            // Cek apakah username sean sudah tersedia
            if (adminRepository.findByUsername("sean").isEmpty()) {

                Admin admin = new Admin();

                admin.setUsername("sean");
                admin.setEmail("sean@example.com");

                // Password diubah menjadi hash BCrypt
                admin.setPassword(
                        passwordEncoder.encode("sean123"));

                admin.setRole("ADMIN");

                adminRepository.save(admin);

                System.out.println("Akun admin berhasil dibuat!");

            } else {

                System.out.println("Akun admin sean sudah tersedia.");

            }
        };
    }
}
