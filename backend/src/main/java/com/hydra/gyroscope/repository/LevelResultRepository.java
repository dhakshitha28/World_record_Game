package com.hydra.gyroscope.repository;

import com.hydra.gyroscope.entity.LevelResult;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface LevelResultRepository extends JpaRepository<LevelResult, Long> {
    List<LevelResult> findByPlayerIdOrderByCreatedDateDesc(Long playerId);
}
