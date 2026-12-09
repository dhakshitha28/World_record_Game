package com.hydra.gyroscope.repository;

import com.hydra.gyroscope.entity.GameProgress;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface GameProgressRepository extends JpaRepository<GameProgress, Long> {
    Optional<GameProgress> findByPlayerId(Long playerId);
}
