package com.ecommerce.authservice.security;

import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import org.springframework.stereotype.Component;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.util.Date;

@Component
public class JwtUtil {

    private static final String SECRET = "my-super-secure-secret-key-my-super-secure-secret-key";

    private final SecretKey key = Keys.hmacShaKeyFor(SECRET.getBytes(StandardCharsets.UTF_8));

    public String generateToken(String username) {
        return Jwts.builder()
                .subject(username)
                .issuedAt(new Date())
                .expiration(new Date(System.currentTimeMillis() + 1000 * 60 * 60)) // 1 hour
                .signWith(key, Jwts.SIG.HS256)
                .compact();
    }

    // 🔐 SECURE parsing (this fixes the vulnerability warning)
    public String validateAndExtractUsername(String token) {
        try {
            Claims claims = Jwts.parser()
                    .verifyWith(key)
                    .build()
                    .parseSignedClaims(token)
                    .getPayload();

            return claims.getSubject();

        } catch (ExpiredJwtException e) {
            throw new RuntimeException("JWT expired");

        } catch (JwtException e) {
            throw new RuntimeException("Invalid JWT");

        } catch (Exception e) {
            throw new RuntimeException("JWT parsing failed");
        }
    }
}
