package com.hydra.gyroscope.dto;

import java.time.Instant;
import java.util.List;

public class GameProgressResponse {
    private Long playerId;
    private Integer currentLevel;
    private Integer highestCompletedLevel;
    private Long totalScore;
    private Instant updatedDate;
    private List<LevelResultItem> recentResults;

    public GameProgressResponse(Long playerId, Integer currentLevel, Integer highestCompletedLevel,
                                Long totalScore, Instant updatedDate, List<LevelResultItem> recentResults) {
        this.playerId = playerId;
        this.currentLevel = currentLevel;
        this.highestCompletedLevel = highestCompletedLevel;
        this.totalScore = totalScore;
        this.updatedDate = updatedDate;
        this.recentResults = recentResults;
    }

    public Long getPlayerId() { return playerId; }
    public Integer getCurrentLevel() { return currentLevel; }
    public Integer getHighestCompletedLevel() { return highestCompletedLevel; }
    public Long getTotalScore() { return totalScore; }
    public Instant getUpdatedDate() { return updatedDate; }
    public List<LevelResultItem> getRecentResults() { return recentResults; }

    public static class LevelResultItem {
        private Integer levelNumber;
        private Long score;
        private Boolean completionStatus;
        private Integer timeTaken;
        private Integer stabilityRating;
        private Instant createdDate;

        public LevelResultItem(Integer levelNumber, Long score, Boolean completionStatus,
                               Integer timeTaken, Integer stabilityRating, Instant createdDate) {
            this.levelNumber = levelNumber;
            this.score = score;
            this.completionStatus = completionStatus;
            this.timeTaken = timeTaken;
            this.stabilityRating = stabilityRating;
            this.createdDate = createdDate;
        }

        public Integer getLevelNumber() { return levelNumber; }
        public Long getScore() { return score; }
        public Boolean getCompletionStatus() { return completionStatus; }
        public Integer getTimeTaken() { return timeTaken; }
        public Integer getStabilityRating() { return stabilityRating; }
        public Instant getCreatedDate() { return createdDate; }
    }
}
