package com.hydra.gyroscope.service;

import com.hydra.gyroscope.dto.LeaderboardResponse;
import com.hydra.gyroscope.entity.LeaderboardEntry;
import com.hydra.gyroscope.repository.LeaderboardRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class LeaderboardService {

    private final LeaderboardRepository leaderboardRepository;

    public LeaderboardService(LeaderboardRepository leaderboardRepository) {
        this.leaderboardRepository = leaderboardRepository;
    }

    public List<LeaderboardResponse> getAll() {
        return leaderboardRepository.findAllByOrderByScoreDescCreatedDateAsc()
                .stream()
                .map(this::toDto)
                .toList();
    }

    public List<LeaderboardResponse> getTop() {
        return leaderboardRepository.findTop10ByOrderByScoreDescCreatedDateAsc()
                .stream()
                .map(this::toDto)
                .toList();
    }

    private LeaderboardResponse toDto(LeaderboardEntry e) {
        return new LeaderboardResponse(
                e.getPlayerId(),
                e.getUsername(),
                e.getScore(),
                e.getHighestCompletedLevel(),
                e.getTimeTaken(),
                e.getCreatedDate()
        );
    }
}
