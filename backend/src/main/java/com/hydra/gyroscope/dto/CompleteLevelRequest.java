package com.hydra.gyroscope.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

public class CompleteLevelRequest {
    @NotNull(message = "playerId is required")
    private Long playerId;

    @NotNull
    @Min(1)
    private Integer levelNumber;

    @NotNull
    @Min(0)
    private Long score;

    @NotNull
    @Min(0)
    private Integer timeTakenSeconds;

    private Integer stabilityRating;
    private Boolean completed = true;

    public Long getPlayerId() { return playerId; }
    public void setPlayerId(Long playerId) { this.playerId = playerId; }
    public Integer getLevelNumber() { return levelNumber; }
    public void setLevelNumber(Integer levelNumber) { this.levelNumber = levelNumber; }
    public Long getScore() { return score; }
    public void setScore(Long score) { this.score = score; }
    public Integer getTimeTakenSeconds() { return timeTakenSeconds; }
    public void setTimeTakenSeconds(Integer timeTakenSeconds) { this.timeTakenSeconds = timeTakenSeconds; }
    public Integer getStabilityRating() { return stabilityRating; }
    public void setStabilityRating(Integer stabilityRating) { this.stabilityRating = stabilityRating; }
    public Boolean getCompleted() { return completed; }
    public void setCompleted(Boolean completed) { this.completed = completed; }
}
