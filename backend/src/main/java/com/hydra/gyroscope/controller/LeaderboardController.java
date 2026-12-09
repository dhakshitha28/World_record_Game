package com.hydra.gyroscope.controller;

import com.hydra.gyroscope.dto.LeaderboardResponse;
import com.hydra.gyroscope.service.LeaderboardService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/leaderboard")
public class LeaderboardController {

    private final LeaderboardService leaderboardService;

    public LeaderboardController(LeaderboardService leaderboardService) {
        this.leaderboardService = leaderboardService;
    }

    @GetMapping
    public ResponseEntity<List<LeaderboardResponse>> getAll() {
        return ResponseEntity.ok(leaderboardService.getAll());
    }

    @GetMapping("/top")
    public ResponseEntity<List<LeaderboardResponse>> getTop() {
        return ResponseEntity.ok(leaderboardService.getTop());
    }
}
