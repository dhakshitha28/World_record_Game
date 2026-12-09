package com.hydra.gyroscope.entity;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "leaderboard")
public class LeaderboardEntry {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "player_id", nullable = false)
    private Long playerId;

    @Column(nullable = false, length = 60)
    private String username;

    @Column(nullable = false)
    private Long score;

    @Column(name = "highest_completed_level", nullable = false)
    private Integer highestCompletedLevel = 1;

    @Column(name = "time_taken", nullable = false)
    private Integer timeTaken = 0;

    @Column(name = "created_date", nullable = false, updatable = false)
    private Instant createdDate = Instant.now();

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getPlayerId() { return playerId; }
    public void setPlayerId(Long playerId) { this.playerId = playerId; }

    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }

    public Long getScore() { return score; }
    public void setScore(Long score) { this.score = score; }

    public Integer getHighestCompletedLevel() { return highestCompletedLevel; }
    public void setHighestCompletedLevel(Integer highestCompletedLevel) { this.highestCompletedLevel = highestCompletedLevel; }

    public Integer getTimeTaken() { return timeTaken; }
    public void setTimeTaken(Integer timeTaken) { this.timeTaken = timeTaken; }

    public Instant getCreatedDate() { return createdDate; }
    public void setCreatedDate(Instant createdDate) { this.createdDate = createdDate; }
}
