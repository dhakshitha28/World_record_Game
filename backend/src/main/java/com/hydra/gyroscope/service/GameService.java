package com.hydra.gyroscope.service;

import com.hydra.gyroscope.config.ApiException;
import com.hydra.gyroscope.dto.CompleteLevelRequest;
import com.hydra.gyroscope.dto.GameProgressResponse;
import com.hydra.gyroscope.dto.SaveProgressRequest;
import com.hydra.gyroscope.entity.GameProgress;
import com.hydra.gyroscope.entity.LeaderboardEntry;
import com.hydra.gyroscope.entity.LevelResult;
import com.hydra.gyroscope.entity.Player;
import com.hydra.gyroscope.repository.GameProgressRepository;
import com.hydra.gyroscope.repository.LeaderboardRepository;
import com.hydra.gyroscope.repository.LevelResultRepository;
import com.hydra.gyroscope.repository.PlayerRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;

@Service
public class GameService {

    private final PlayerRepository playerRepository;
    private final GameProgressRepository gameProgressRepository;
    private final LevelResultRepository levelResultRepository;
    private final LeaderboardRepository leaderboardRepository;

    public GameService(PlayerRepository playerRepository,
                       GameProgressRepository gameProgressRepository,
                       LevelResultRepository levelResultRepository,
                       LeaderboardRepository leaderboardRepository) {
        this.playerRepository = playerRepository;
        this.gameProgressRepository = gameProgressRepository;
        this.levelResultRepository = levelResultRepository;
        this.leaderboardRepository = leaderboardRepository;
    }

    @Transactional
    public GameProgressResponse saveProgress(SaveProgressRequest req) {
        Player player = playerRepository.findById(req.getPlayerId())
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Player not found: " + req.getPlayerId()));

        int highest = Math.max(player.getHighestCompletedLevel(), req.getHighestCompletedLevel());
        long score = Math.max(player.getTotalScore(), req.getTotalScore());

        player.setCurrentLevel(req.getCurrentLevel());
        player.setHighestCompletedLevel(highest);
        player.setTotalScore(score);
        playerRepository.save(player);

        GameProgress progress = gameProgressRepository.findByPlayerId(player.getId())
                .orElseGet(() -> {
                    GameProgress gp = new GameProgress();
                    gp.setPlayerId(player.getId());
                    return gp;
                });
        progress.setCurrentLevel(req.getCurrentLevel());
        progress.setHighestCompletedLevel(highest);
        progress.setTotalScore(score);
        progress.setUpdatedDate(Instant.now());
        gameProgressRepository.save(progress);

        return getProgress(player.getId());
    }

    public GameProgressResponse getProgress(Long playerId) {
        Player player = playerRepository.findById(playerId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Player not found: " + playerId));

        GameProgress progress = gameProgressRepository.findByPlayerId(playerId)
                .orElseGet(() -> {
                    GameProgress gp = new GameProgress();
                    gp.setPlayerId(playerId);
                    gp.setCurrentLevel(player.getCurrentLevel());
                    gp.setHighestCompletedLevel(player.getHighestCompletedLevel());
                    gp.setTotalScore(player.getTotalScore());
                    return gp;
                });

        List<GameProgressResponse.LevelResultItem> items = levelResultRepository
                .findByPlayerIdOrderByCreatedDateDesc(playerId)
                .stream()
                .limit(10)
                .map(r -> new GameProgressResponse.LevelResultItem(
                        r.getLevelNumber(),
                        r.getScore(),
                        r.getCompletionStatus(),
                        r.getTimeTaken(),
                        r.getStabilityRating(),
                        r.getCreatedDate()
                ))
                .toList();

        return new GameProgressResponse(
                playerId,
                progress.getCurrentLevel(),
                progress.getHighestCompletedLevel(),
                progress.getTotalScore(),
                progress.getUpdatedDate(),
                items
        );
    }

    @Transactional
    public GameProgressResponse completeLevel(CompleteLevelRequest req) {
        Player player = playerRepository.findById(req.getPlayerId())
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Player not found: " + req.getPlayerId()));

        LevelResult result = new LevelResult();
        result.setPlayerId(player.getId());
        result.setLevelNumber(req.getLevelNumber());
        result.setScore(req.getScore());
        result.setCompletionStatus(Boolean.TRUE.equals(req.getCompleted()));
        result.setTimeTaken(req.getTimeTakenSeconds());
        result.setStabilityRating(req.getStabilityRating());
        levelResultRepository.save(result);

        if (Boolean.TRUE.equals(req.getCompleted())) {
            int highest = Math.max(player.getHighestCompletedLevel(), req.getLevelNumber());
            long newTotal = player.getTotalScore() + req.getScore();
            player.setHighestCompletedLevel(highest);
            player.setCurrentLevel(Math.min(2, req.getLevelNumber() + 1));
            player.setTotalScore(newTotal);
            playerRepository.save(player);

            GameProgress progress = gameProgressRepository.findByPlayerId(player.getId())
                    .orElseGet(() -> {
                        GameProgress gp = new GameProgress();
                        gp.setPlayerId(player.getId());
                        return gp;
                    });
            progress.setCurrentLevel(player.getCurrentLevel());
            progress.setHighestCompletedLevel(highest);
            progress.setTotalScore(newTotal);
            progress.setUpdatedDate(Instant.now());
            gameProgressRepository.save(progress);

            // Update or insert player's leaderboard best record
            LeaderboardEntry entry = leaderboardRepository.findByPlayerId(player.getId())
                    .orElseGet(() -> {
                        LeaderboardEntry le = new LeaderboardEntry();
                        le.setPlayerId(player.getId());
                        le.setUsername(player.getUsername());
                        le.setScore(0L);
                        return le;
                    });
            entry.setUsername(player.getUsername());
            if (newTotal >= entry.getScore()) {
                entry.setScore(newTotal);
                entry.setHighestCompletedLevel(highest);
                entry.setTimeTaken(req.getTimeTakenSeconds());
            }
            leaderboardRepository.save(entry);
        }

        return getProgress(player.getId());
    }
}
