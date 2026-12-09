package com.hydra.gyroscope.entity;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "game_progress")
public class GameProgress {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "player_id", nullable = false, unique = true)
    private Long playerId;

    @Column(name = "current_level", nullable = false)
    private Integer currentLevel = 1;

    @Column(name = "highest_completed_level", nullable = false)
    private Integer highestCompletedLevel = 0;

    @Column(name = "total_score", nullable = false)
    private Long totalScore = 0L;

    @Column(name = "updated_date", nullable = false)
    private Instant updatedDate = Instant.now();

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getPlayerId() { return playerId; }
    public void setPlayerId(Long playerId) { this.playerId = playerId; }

    public Integer getCurrentLevel() { return currentLevel; }
    public void setCurrentLevel(Integer currentLevel) { this.currentLevel = currentLevel; }

    public Integer getHighestCompletedLevel() { return highestCompletedLevel; }
    public void setHighestCompletedLevel(Integer highestCompletedLevel) { this.highestCompletedLevel = highestCompletedLevel; }

    public Long getTotalScore() { return totalScore; }
    public void setTotalScore(Long totalScore) { this.totalScore = totalScore; }

    public Instant getUpdatedDate() { return updatedDate; }
    public void setUpdatedDate(Instant updatedDate) { this.updatedDate = updatedDate; }
}
