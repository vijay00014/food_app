package com.bitebook.backend.config;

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
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers("/api/auth/signin").permitAll() // allow login
                        .requestMatchers("/api/auth/signup").permitAll() // allow signup
                        .requestMatchers("/api/auth/**").permitAll() // allow everything in /api/auth/
                        .anyRequest().authenticated());

        return http.build();
    }
}
