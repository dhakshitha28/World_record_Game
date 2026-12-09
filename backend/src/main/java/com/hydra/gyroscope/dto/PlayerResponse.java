package com.hydra.gyroscope.dto;

import java.time.Instant;

public class PlayerResponse {
    private Long id;
    private String username;
    private String email;
    private Integer currentLevel;
    private Integer highestCompletedLevel;
    private Long totalScore;
    private Instant createdDate;

    public PlayerResponse(Long id, String username, String email, Integer currentLevel,
                          Integer highestCompletedLevel, Long totalScore, Instant createdDate) {
        this.id = id;
        this.username = username;
        this.email = email;
        this.currentLevel = currentLevel;
        this.highestCompletedLevel = highestCompletedLevel;
        this.totalScore = totalScore;
        this.createdDate = createdDate;
    }

    public Long getId() { return id; }
    public String getUsername() { return username; }
    public String getEmail() { return email; }
    public Integer getCurrentLevel() { return currentLevel; }
    public Integer getHighestCompletedLevel() { return highestCompletedLevel; }
    public Long getTotalScore() { return totalScore; }
    public Instant getCreatedDate() { return createdDate; }
}
