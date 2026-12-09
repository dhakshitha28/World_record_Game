package com.hydra.gyroscope.repository;

import com.hydra.gyroscope.entity.LeaderboardEntry;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface LeaderboardRepository extends JpaRepository<LeaderboardEntry, Long> {
    List<LeaderboardEntry> findAllByOrderByScoreDescCreatedDateAsc();
    List<LeaderboardEntry> findTop10ByOrderByScoreDescCreatedDateAsc();
    Optional<LeaderboardEntry> findByPlayerId(Long playerId);
}
