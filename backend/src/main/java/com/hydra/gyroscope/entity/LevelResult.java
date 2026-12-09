package com.hydra.gyroscope.entity;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "level_results")
public class LevelResult {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "player_id", nullable = false)
    private Long playerId;

    @Column(name = "level_number", nullable = false)
    private Integer levelNumber;

    @Column(nullable = false)
    private Long score;

    @Column(name = "completion_status", nullable = false)
    private Boolean completionStatus = true;

    @Column(name = "time_taken", nullable = false)
    private Integer timeTaken;

    @Column(name = "stability_rating")
    private Integer stabilityRating;

    @Column(name = "created_date", nullable = false, updatable = false)
    private Instant createdDate = Instant.now();

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getPlayerId() { return playerId; }
    public void setPlayerId(Long playerId) { this.playerId = playerId; }

    public Integer getLevelNumber() { return levelNumber; }
    public void setLevelNumber(Integer levelNumber) { this.levelNumber = levelNumber; }

    public Long getScore() { return score; }
    public void setScore(Long score) { this.score = score; }

    public Boolean getCompletionStatus() { return completionStatus; }
    public void setCompletionStatus(Boolean completionStatus) { this.completionStatus = completionStatus; }

    public Integer getTimeTaken() { return timeTaken; }
    public void setTimeTaken(Integer timeTaken) { this.timeTaken = timeTaken; }

    public Integer getStabilityRating() { return stabilityRating; }
    public void setStabilityRating(Integer stabilityRating) { this.stabilityRating = stabilityRating; }

    public Instant getCreatedDate() { return createdDate; }
    public void setCreatedDate(Instant createdDate) { this.createdDate = createdDate; }
}
