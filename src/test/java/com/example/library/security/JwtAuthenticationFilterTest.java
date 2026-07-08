package com.example.library.security;

import org.junit.jupiter.api.Test;
import org.mockito.Mockito;

import static org.junit.jupiter.api.Assertions.assertNotNull;

class JwtAuthenticationFilterTest {

    @Test
    void shouldCreateJwtFilterInstance() {
        JwtService jwtService = Mockito.mock(JwtService.class);
        UserDetailsServiceImpl userDetailsService = Mockito.mock(UserDetailsServiceImpl.class);

        JwtAuthenticationFilter filter = new JwtAuthenticationFilter(jwtService, userDetailsService);
        assertNotNull(filter);
    }
}
