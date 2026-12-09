package com.hydra.gyroscope.dto;

import java.time.Instant;

public class LeaderboardResponse {
    private Long playerId;
    private String username;
    private Long score;
    private Integer highestCompletedLevel;
    private Integer timeTaken;
    private Instant createdDate;

    public LeaderboardResponse(Long playerId, String username, Long score,
                               Integer highestCompletedLevel, Integer timeTaken, Instant createdDate) {
        this.playerId = playerId;
        this.username = username;
        this.score = score;
        this.highestCompletedLevel = highestCompletedLevel;
        this.timeTaken = timeTaken;
        this.createdDate = createdDate;
    }

    public Long getPlayerId() { return playerId; }
    public String getUsername() { return username; }
    public Long getScore() { return score; }
    public Integer getHighestCompletedLevel() { return highestCompletedLevel; }
    public Integer getTimeTaken() { return timeTaken; }
    public Instant getCreatedDate() { return createdDate; }
}
