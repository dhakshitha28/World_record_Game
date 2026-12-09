package com.hydra.gyroscope.service;

import com.hydra.gyroscope.config.ApiException;
import com.hydra.gyroscope.dto.LoginRequest;
import com.hydra.gyroscope.dto.PlayerResponse;
import com.hydra.gyroscope.dto.RegisterRequest;
import com.hydra.gyroscope.entity.GameProgress;
import com.hydra.gyroscope.entity.Player;
import com.hydra.gyroscope.repository.GameProgressRepository;
import com.hydra.gyroscope.repository.PlayerRepository;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private final PlayerRepository playerRepository;
    private final GameProgressRepository gameProgressRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthService(PlayerRepository playerRepository,
                       GameProgressRepository gameProgressRepository,
                       PasswordEncoder passwordEncoder) {
        this.playerRepository = playerRepository;
        this.gameProgressRepository = gameProgressRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Transactional
    public PlayerResponse register(RegisterRequest req) {
        String cleanUsername = req.getUsername().trim();
        String cleanEmail = req.getEmail().trim().toLowerCase();

        if (playerRepository.existsByUsername(cleanUsername)) {
            throw new ApiException(HttpStatus.CONFLICT, "Username already exists");
        }
        if (playerRepository.existsByEmail(cleanEmail)) {
            throw new ApiException(HttpStatus.CONFLICT, "Email already registered");
        }

        Player player = new Player();
        player.setUsername(cleanUsername);
        player.setEmail(cleanEmail);
        player.setPasswordHash(passwordEncoder.encode(req.getPassword()));
        player.setCurrentLevel(1);
        player.setHighestCompletedLevel(0);
        player.setTotalScore(0L);
        Player saved = playerRepository.save(player);

        GameProgress progress = new GameProgress();
        progress.setPlayerId(saved.getId());
        progress.setCurrentLevel(1);
        progress.setHighestCompletedLevel(0);
        progress.setTotalScore(0L);
        gameProgressRepository.save(progress);

        return toResponse(saved);
    }

    public PlayerResponse login(LoginRequest req) {
        String key = req.getUsernameOrEmail().trim();
        Player player = playerRepository.findByUsername(key)
                .or(() -> playerRepository.findByEmail(key.toLowerCase()))
                .orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "Invalid username/email or password"));

        if (!passwordEncoder.matches(req.getPassword(), player.getPasswordHash())) {
            throw new ApiException(HttpStatus.UNAUTHORIZED, "Invalid username/email or password");
        }

        return toResponse(player);
    }

    public static PlayerResponse toResponse(Player p) {
        return new PlayerResponse(
                p.getId(),
                p.getUsername(),
                p.getEmail(),
                p.getCurrentLevel(),
                p.getHighestCompletedLevel(),
                p.getTotalScore(),
                p.getCreatedDate()
        );
    }
}
