package com.hti.safety.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
public class SecurityConfig {

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            .csrf(csrf -> csrf.disable())
            .cors(cors -> {}) // enable CORS using the CorsConfig bean
            .authorizeHttpRequests(auth -> auth
                .anyRequest().permitAll()
            );

        System.out.println("✅ Security filter configured (CORS + CSRF disabled)");
        return http.build();
    }
}
