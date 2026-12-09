package com.hydra.gyroscope;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.hydra.gyroscope.repository.PlayerRepository;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class HydraGyroscopeApplicationTests {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private PlayerRepository playerRepository;

    @Test
    void fullPlayerLifecycleAndLeaderboardIntegration() throws Exception {
        // 1. Register player
        String registerJson = """
                {
                  "username": "hydra_pilot",
                  "email": "pilot@hydra.io",
                  "password": "securePassword123"
                }
                """;
        MvcResult regResult = mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(registerJson))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.username").value("hydra_pilot"))
                .andReturn();

        JsonNode regNode = objectMapper.readTree(regResult.getResponse().getContentAsString());
        long playerId = regNode.get("id").asLong();

        // Verify password is hashed, never plain-text
        var storedPlayer = playerRepository.findById(playerId).orElseThrow();
        assertThat(storedPlayer.getPasswordHash()).isNotEqualTo("securePassword123");
        assertThat(storedPlayer.getPasswordHash()).startsWith("$2");

        // 2. Login player
        String loginJson = """
                {
                  "usernameOrEmail": "hydra_pilot",
                  "password": "securePassword123"
                }
                """;
        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(loginJson))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(playerId));

        // 3. Get player profile
        mockMvc.perform(get("/api/players/" + playerId))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.username").value("hydra_pilot"));

        // 4. Complete Level 1
        String completeJson = """
                {
                  "playerId": %d,
                  "levelNumber": 1,
                  "score": 2150,
                  "timeTakenSeconds": 42,
                  "stabilityRating": 91,
                  "completed": true
                }
                """.formatted(playerId);
        mockMvc.perform(post("/api/game/complete-level")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(completeJson))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.highestCompletedLevel").value(1))
                .andExpect(jsonPath("$.totalScore").value(2150));

        // 5. Save progress
        String progressJson = """
                {
                  "playerId": %d,
                  "currentLevel": 2,
                  "highestCompletedLevel": 1,
                  "totalScore": 2150
                }
                """.formatted(playerId);
        mockMvc.perform(post("/api/game/save-progress")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(progressJson))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.currentLevel").value(2));

        // 6. Get progress
        mockMvc.perform(get("/api/game/progress/" + playerId))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.recentResults[0].levelNumber").value(1));

        // 7. Leaderboard endpoints
        mockMvc.perform(get("/api/leaderboard"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].username").value("hydra_pilot"))
                .andExpect(jsonPath("$[0].score").value(2150));

        mockMvc.perform(get("/api/leaderboard/top"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].username").value("hydra_pilot"));
    }
}
