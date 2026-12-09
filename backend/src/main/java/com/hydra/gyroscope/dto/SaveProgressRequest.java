package com.hydra.gyroscope.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

public class SaveProgressRequest {
    @NotNull(message = "playerId is required")
    private Long playerId;

    @NotNull
    @Min(1)
    private Integer currentLevel;

    @NotNull
    @Min(0)
    private Integer highestCompletedLevel;

    @NotNull
    @Min(0)
    private Long totalScore;

    public Long getPlayerId() { return playerId; }
    public void setPlayerId(Long playerId) { this.playerId = playerId; }
    public Integer getCurrentLevel() { return currentLevel; }
    public void setCurrentLevel(Integer currentLevel) { this.currentLevel = currentLevel; }
    public Integer getHighestCompletedLevel() { return highestCompletedLevel; }
    public void setHighestCompletedLevel(Integer highestCompletedLevel) { this.highestCompletedLevel = highestCompletedLevel; }
    public Long getTotalScore() { return totalScore; }
    public void setTotalScore(Long totalScore) { this.totalScore = totalScore; }
}
