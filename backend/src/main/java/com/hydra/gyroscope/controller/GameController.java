package com.hydra.gyroscope.controller;

import com.hydra.gyroscope.dto.CompleteLevelRequest;
import com.hydra.gyroscope.dto.GameProgressResponse;
import com.hydra.gyroscope.dto.SaveProgressRequest;
import com.hydra.gyroscope.service.GameService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/game")
public class GameController {

    private final GameService gameService;

    public GameController(GameService gameService) {
        this.gameService = gameService;
    }

    @PostMapping("/save-progress")
    public ResponseEntity<GameProgressResponse> saveProgress(@Valid @RequestBody SaveProgressRequest request) {
        return ResponseEntity.ok(gameService.saveProgress(request));
    }

    @GetMapping("/progress/{playerId}")
    public ResponseEntity<GameProgressResponse> getProgress(@PathVariable Long playerId) {
        return ResponseEntity.ok(gameService.getProgress(playerId));
    }

    @PostMapping("/complete-level")
    public ResponseEntity<GameProgressResponse> completeLevel(@Valid @RequestBody CompleteLevelRequest request) {
        return ResponseEntity.ok(gameService.completeLevel(request));
    }
}
