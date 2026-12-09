package com.hydra.gyroscope.service;

import com.hydra.gyroscope.config.ApiException;
import com.hydra.gyroscope.dto.PlayerResponse;
import com.hydra.gyroscope.entity.Player;
import com.hydra.gyroscope.repository.PlayerRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

@Service
public class PlayerService {

    private final PlayerRepository playerRepository;

    public PlayerService(PlayerRepository playerRepository) {
        this.playerRepository = playerRepository;
    }

    public PlayerResponse getPlayerById(Long id) {
        Player player = playerRepository.findById(id)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Player not found: " + id));
        return AuthService.toResponse(player);
    }
}
