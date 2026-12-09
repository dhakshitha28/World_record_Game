# G1692 – HYDRA GYROSCOPE

**Confluent-Canal Gyroscope (Precession-Driven Simulation)** — A full-stack 2D hydraulic engineering simulation game built with React.js, HTML5 Canvas, Java Spring Boot, MySQL, and Docker.

---

## Project Overview

- **Game ID:** `G1692`
- **Genre:** Simulation (Medium Difficulty)
- **Theme:** Futuristic braided delta aqueducts, rotating gimbal rings, hydraulic precession, color-coded cycling barriers (`CYAN` / `AMBER` / `RED`), and oscillating silted floodgate locks.

### Levels
1. **Level 1 – Aqueduct Training (Easy):** Single stabilization platform, calm canal current, small telegraphed jolts, dynamic barrier gate, and guided on-screen instructions.
2. **Level 2 – Braided Delta Challenge (Medium):** Dual split aqueduct lanes with two independent platforms (`North` & `South`), stronger jolts, faster cycling barriers, and dual silted floodgate locks.

---

## Controls

| Input | Action |
|---|---|
| `A` / `Left Arrow` | Rotate gyroscope gimbal left |
| `D` / `Right Arrow` | Rotate gyroscope gimbal right |
| `W` / `Up Arrow` | Increase stabilization force (rotor RPM) |
| `S` / `Down Arrow` | Reduce stabilization force |
| `Mouse Click / Drag` | Pilot gyroscope across aqueduct lanes, drag on-canvas Gimbal Dial, or click Level 2 target platform |
| `Mouse Wheel` | Adjust stabilization force |
| `1` / `2` / `Tab` | Switch primary precession coupling target (Level 2) |
| `Space` | Pause / Resume |
| `R` | Restart current level |
| `ESC` | Return to Main Menu |

---

## Architecture

```
hydra-gyroscope/
├── frontend/                  # React + Vite + HTML5 Canvas simulation
│   ├── src/
│   │   ├── components/        # MainMenu, GameCanvas, GameHUD, LevelSelection, Tutorial, PauseMenu, LevelComplete, GameOver, Settings
│   │   ├── game/              # constants.js, levels.js, physics.js, renderer.js, soundEngine.js
│   │   ├── hooks/             # useKeyboardControls.js
│   │   ├── services/          # api.js (REST integration + offline resilience)
│   │   └── styles/            # index.css (glassmorphism futuristic HUD theme)
│   ├── Dockerfile
│   └── nginx.conf
├── backend/                   # Java 21 + Spring Boot 3.4 + Spring Data JPA + MySQL
│   ├── src/main/java/com/hydra/gyroscope/
│   │   ├── config/            # AppConfig (CORS, BCrypt), GlobalExceptionHandler
│   │   ├── controller/        # AuthController, PlayerController, GameController, LeaderboardController
│   │   ├── dto/               # Request & response DTOs
│   │   ├── entity/            # players, game_progress, level_results, leaderboard
│   │   ├── repository/        # JPA repositories
│   │   └── service/           # Business logic services
│   └── Dockerfile
├── docker-compose.yml
└── README.md
```

---

## REST API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| `POST` | `/api/auth/register` | Register new operator (BCrypt password hash) |
| `POST` | `/api/auth/login` | Authenticate operator |
| `GET` | `/api/players/{id}` | Fetch operator profile |
| `POST` | `/api/game/save-progress` | Persist current level & score |
| `GET` | `/api/game/progress/{playerId}` | Retrieve progress & recent level results |
| `POST` | `/api/game/complete-level` | Record level completion & update leaderboard |
| `GET` | `/api/leaderboard` | Full leaderboard sorted by score |
| `GET` | `/api/leaderboard/top` | Top 10 leaderboard scores |

---

## Running the Project

### Option 1: Docker Compose (Recommended)
```bash
docker compose up --build
```
- **Frontend:** `http://localhost:3000`
- **Backend API:** `http://localhost:8080/api`
- **MySQL:** `localhost:3306` (`hydra_gyroscope`)

### Option 2: Local Development
**Backend (requires MySQL running on port 3306):**
```bash
cd backend
mvn spring-boot:run
```
**Frontend:**
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173`.

### Running Automated Tests
```bash
# Frontend physics & gameplay tests
cd frontend && npm test

# Backend Spring Boot + JPA + MockMvc tests
cd backend && mvn test
```
