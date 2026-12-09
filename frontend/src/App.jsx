import React, { useCallback, useEffect, useMemo, useState } from 'react';
import AqueductBackground from './components/AqueductBackground.jsx';
import GameCanvas from './components/GameCanvas.jsx';
import GameHUD from './components/GameHUD.jsx';
import GameOver from './components/GameOver.jsx';
import LevelComplete from './components/LevelComplete.jsx';
import LevelSelection from './components/LevelSelection.jsx';
import MainMenu from './components/MainMenu.jsx';
import PauseMenu from './components/PauseMenu.jsx';
import Settings from './components/Settings.jsx';
import Tutorial from './components/Tutorial.jsx';
import { GAME_STATES } from './game/constants.js';
import { getLevelById, LEVELS } from './game/levels.js';
import soundEngine from './game/soundEngine.js';
import { useKeyboardControls } from './hooks/useKeyboardControls.js';
import gameApi from './services/api.js';

export default function App() {
  const [gameState, setGameState] = useState(GAME_STATES.MAIN_MENU);
  const [currentLevelId, setCurrentLevelId] = useState(1);
  const [runId, setRunId] = useState(1);
  const [hud, setHud] = useState(null);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [volume, setVolume] = useState(0.45);
  const [switchTargetSignal, setSwitchTargetSignal] = useState(null);
  const [hudControlSignal, setHudControlSignal] = useState(null);

  // Player & backend sync state
  const [player, setPlayer] = useState(() => {
    try {
      const saved = localStorage.getItem('hydra_player');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [highestCompletedLevel, setHighestCompletedLevel] = useState(() => {
    try {
      return Number(localStorage.getItem('hydra_highest_level') || 0);
    } catch {
      return 0;
    }
  });
  const [leaderboard, setLeaderboard] = useState([]);
  const [backendStatus, setBackendStatus] = useState('checking');
  const [syncStatus, setSyncStatus] = useState('');

  const levelConfig = useMemo(() => getLevelById(currentLevelId), [currentLevelId]);

  const refreshLeaderboard = useCallback(async () => {
    try {
      const top = await gameApi.getTopLeaderboard();
      setLeaderboard(Array.isArray(top) ? top : []);
      setBackendStatus('online');
    } catch {
      setBackendStatus('offline');
    }
  }, []);

  useEffect(() => {
    refreshLeaderboard();
  }, [refreshLeaderboard]);

  useEffect(() => {
    soundEngine.setEnabled(soundEnabled);
  }, [soundEnabled]);

  useEffect(() => {
    soundEngine.setVolume(volume);
  }, [volume]);

  const startLevel = useCallback((lvlId) => {
    soundEngine.playClick();
    setCurrentLevelId(lvlId);
    setRunId((n) => n + 1);
    setSyncStatus('');
    setGameState(GAME_STATES.PLAYING);
  }, []);

  const handleTogglePause = useCallback(() => {
    soundEngine.playClick();
    setGameState((prev) =>
      prev === GAME_STATES.PLAYING
        ? GAME_STATES.PAUSED
        : prev === GAME_STATES.PAUSED
          ? GAME_STATES.PLAYING
          : prev
    );
  }, []);

  const handleRestart = useCallback(() => {
    soundEngine.playClick();
    setRunId((n) => n + 1);
    setSyncStatus('');
    setGameState(GAME_STATES.PLAYING);
  }, []);

  const handleReturnToMenu = useCallback(() => {
    soundEngine.playClick();
    setGameState(GAME_STATES.MAIN_MENU);
    refreshLeaderboard();
  }, [refreshLeaderboard]);

  const handleSwitchTarget = useCallback((target) => {
    setSwitchTargetSignal({ target, nonce: Date.now() + Math.random() });
  }, []);

  const keysRef = useKeyboardControls({
    isPlaying: gameState === GAME_STATES.PLAYING,
    isPaused: gameState === GAME_STATES.PAUSED,
    onTogglePause: handleTogglePause,
    onRestart: handleRestart,
    onEscape: handleReturnToMenu,
    onSwitchTarget: handleSwitchTarget,
  });

  const handleLevelComplete = useCallback(
    async (finalHud) => {
      setHud(finalHud);
      const nextHighest = Math.max(highestCompletedLevel, finalHud.levelId);
      setHighestCompletedLevel(nextHighest);
      localStorage.setItem('hydra_highest_level', String(nextHighest));

      const isLast = finalHud.levelId >= LEVELS.length;
      setGameState(isLast ? GAME_STATES.FINAL_RESULTS : GAME_STATES.LEVEL_COMPLETED);

      if (player?.id) {
        try {
          setSyncStatus('Saving telemetry to Hydra server...');
          const timeTaken = Math.round(finalHud.elapsedTime);
          await gameApi.completeLevel({
            playerId: player.id,
            levelNumber: finalHud.levelId,
            score: finalHud.score,
            timeTakenSeconds: timeTaken,
            stabilityRating: Math.round(finalHud.stabilityPct),
            completed: true,
          });
          const refreshed = await gameApi.getPlayer(player.id);
          setPlayer(refreshed);
          localStorage.setItem('hydra_player', JSON.stringify(refreshed));
          await refreshLeaderboard();
          setSyncStatus('Progress and World Record score saved to database.');
        } catch (err) {
          setSyncStatus(`Offline mode: local progress saved (${err.message})`);
        }
      } else {
        setSyncStatus('Sign in on the Main Menu to submit your score to the global leaderboard.');
      }
    },
    [highestCompletedLevel, player, refreshLeaderboard]
  );

  const handleGameOver = useCallback((finalHud) => {
    setHud(finalHud);
    setGameState(GAME_STATES.GAME_OVER);
  }, []);

  const handleAuthLogin = async (creds) => {
    const logged = await gameApi.login(creds);
    setPlayer(logged);
    localStorage.setItem('hydra_player', JSON.stringify(logged));
    if (logged.highestCompletedLevel) {
      setHighestCompletedLevel((h) => Math.max(h, logged.highestCompletedLevel));
    }
    setBackendStatus('online');
    soundEngine.playCyanPass();
  };

  const handleAuthRegister = async (creds) => {
    const created = await gameApi.register(creds);
    setPlayer(created);
    localStorage.setItem('hydra_player', JSON.stringify(created));
    setBackendStatus('online');
    soundEngine.playCyanPass();
  };

  const handleLogout = () => {
    setPlayer(null);
    localStorage.removeItem('hydra_player');
    soundEngine.playClick();
  };

  const inActiveSession =
    gameState === GAME_STATES.PLAYING ||
    gameState === GAME_STATES.PAUSED ||
    gameState === GAME_STATES.LEVEL_COMPLETED ||
    gameState === GAME_STATES.FINAL_RESULTS ||
    gameState === GAME_STATES.GAME_OVER;

  return (
    <div style={{ minHeight: '100vh', position: 'relative' }}>
      <AqueductBackground />

      {gameState === GAME_STATES.MAIN_MENU && (
        <MainMenu
          player={player}
          leaderboard={leaderboard}
          backendStatus={backendStatus}
          soundEnabled={soundEnabled}
          onPlayGame={() => startLevel(1)}
          onOpenLevels={() => {
            soundEngine.playClick();
            setGameState(GAME_STATES.LEVEL_SELECTION);
          }}
          onOpenTutorial={() => {
            soundEngine.playClick();
            setGameState(GAME_STATES.TUTORIAL);
          }}
          onOpenSettings={() => {
            soundEngine.playClick();
            setGameState(GAME_STATES.SETTINGS);
          }}
          onToggleSound={() => setSoundEnabled((s) => !s)}
          onAuthLogin={handleAuthLogin}
          onAuthRegister={handleAuthRegister}
          onLogout={handleLogout}
        />
      )}

      {gameState === GAME_STATES.LEVEL_SELECTION && (
        <LevelSelection
          highestCompletedLevel={highestCompletedLevel}
          onSelectLevel={startLevel}
          onBack={handleReturnToMenu}
        />
      )}

      {gameState === GAME_STATES.TUTORIAL && (
        <Tutorial onBack={handleReturnToMenu} onStartLevel1={() => startLevel(1)} />
      )}

      {gameState === GAME_STATES.SETTINGS && (
        <Settings
          soundEnabled={soundEnabled}
          volume={volume}
          onToggleSound={() => setSoundEnabled((s) => !s)}
          onChangeVolume={setVolume}
          onBack={handleReturnToMenu}
        />
      )}

      {inActiveSession && (
        <div
          style={{
            position: 'relative',
            zIndex: 2,
            padding: '14px 16px',
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
          }}
        >
          <GameHUD
            hud={hud}
            isPaused={gameState === GAME_STATES.PAUSED}
            soundEnabled={soundEnabled}
            onTogglePause={handleTogglePause}
            onRestart={handleRestart}
            onToggleSound={() => setSoundEnabled((s) => !s)}
            onNudgeGimbal={(delta) =>
              setHudControlSignal({ type: 'gimbal', delta, nonce: Date.now() + Math.random() })
            }
            onAdjustForce={(delta) =>
              setHudControlSignal({ type: 'force', delta, nonce: Date.now() + Math.random() })
            }
          />

          <GameCanvas
            levelConfig={levelConfig}
            isPlaying={gameState === GAME_STATES.PLAYING}
            isPaused={gameState === GAME_STATES.PAUSED}
            runId={runId}
            keysRef={keysRef}
            switchTargetSignal={switchTargetSignal}
            hudControlSignal={hudControlSignal}
            onHudUpdate={setHud}
            onLevelComplete={handleLevelComplete}
            onGameOver={handleGameOver}
          />
        </div>
      )}

      {gameState === GAME_STATES.PAUSED && (
        <PauseMenu
          levelName={`Level ${levelConfig.id}: ${levelConfig.name}`}
          onResume={handleTogglePause}
          onRestart={handleRestart}
          onMainMenu={handleReturnToMenu}
        />
      )}

      {(gameState === GAME_STATES.LEVEL_COMPLETED || gameState === GAME_STATES.FINAL_RESULTS) && (
        <LevelComplete
          hud={hud}
          hasNextLevel={currentLevelId < LEVELS.length}
          isFinalVictory={gameState === GAME_STATES.FINAL_RESULTS}
          syncStatus={syncStatus}
          onNextLevel={() => startLevel(currentLevelId + 1)}
          onRestart={handleRestart}
          onMainMenu={handleReturnToMenu}
        />
      )}

      {gameState === GAME_STATES.GAME_OVER && (
        <GameOver hud={hud} onRestart={handleRestart} onMainMenu={handleReturnToMenu} />
      )}
    </div>
  );
}
