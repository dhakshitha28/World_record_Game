import React, { useEffect, useRef } from 'react';
import { CANVAS_HEIGHT, CANVAS_WIDTH, PHYSICS } from '../game/constants.js';
import { createInitialSimulationState, clamp, stepSimulation } from '../game/physics.js';
import { renderSimulation } from '../game/renderer.js';
import soundEngine from '../game/soundEngine.js';

export default function GameCanvas({
  levelConfig,
  isPlaying,
  isPaused,
  runId,
  keysRef,
  switchTargetSignal,
  hudControlSignal,
  onHudUpdate,
  onLevelComplete,
  onGameOver,
}) {
  const canvasRef = useRef(null);
  const simRef = useRef(null);
  const interactiveRef = useRef({ draggingDial: false, draggingVessel: false });
  const hudTimerRef = useRef(0);

  // Initialize / restart simulation when level or runId changes
  useEffect(() => {
    simRef.current = createInitialSimulationState(levelConfig);
    onHudUpdate?.(buildHudSnapshot(simRef.current, levelConfig));
  }, [levelConfig, runId]);

  // Handle Level 2 target switch signal from keyboard (1/2/Tab)
  useEffect(() => {
    if (!simRef.current || !switchTargetSignal) return;
    const sim = simRef.current;
    if (sim.platforms.length > 1) {
      if (switchTargetSignal.target === 'toggle') {
        sim.activeTargetIndex = (sim.activeTargetIndex + 1) % sim.platforms.length;
      } else if (typeof switchTargetSignal.target === 'number') {
        sim.activeTargetIndex = Math.min(sim.platforms.length - 1, switchTargetSignal.target);
      }
      soundEngine.playClick();
    }
  }, [switchTargetSignal]);

  // Handle HUD quick control nudges
  useEffect(() => {
    if (!simRef.current || !hudControlSignal) return;
    const { gyro } = simRef.current;
    if (hudControlSignal.type === 'gimbal') {
      gyro.gimbalAngleDeg = clamp(
        gyro.gimbalAngleDeg + hudControlSignal.delta,
        -PHYSICS.GIMBAL_MAX_ANGLE,
        PHYSICS.GIMBAL_MAX_ANGLE
      );
    } else if (hudControlSignal.type === 'force') {
      gyro.stabilizationForce = clamp(
        gyro.stabilizationForce + hudControlSignal.delta,
        PHYSICS.MIN_FORCE,
        PHYSICS.MAX_FORCE
      );
    }
    soundEngine.playClick();
  }, [hudControlSignal]);

  // Main animation & physics loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId = 0;
    let lastTime = performance.now();

    const loop = (now) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;

      const sim = simRef.current;
      if (sim) {
        if (isPlaying && !isPaused && !sim.outcome) {
          stepSimulation(sim, levelConfig, keysRef.current, dt);

          // Trigger audio cues
          sim.events.forEach((evt) => {
            if (evt === 'jolt') soundEngine.playJolt();
            else if (evt === 'cyan_pass') soundEngine.playCyanPass();
            else if (evt === 'amber_warn') soundEngine.playAmberWarn();
            else if (evt === 'danger_hit') soundEngine.playDangerHit();
            else if (evt === 'phase_shift') soundEngine.playPhaseShift();
            else if (evt === 'level_complete') soundEngine.playLevelComplete();
            else if (evt === 'game_over') soundEngine.playGameOver();
          });

          // Throttle React HUD state updates (~15 fps is crisp & low overhead)
          hudTimerRef.current += dt;
          if (hudTimerRef.current >= 0.065 || sim.outcome) {
            hudTimerRef.current = 0;
            onHudUpdate?.(buildHudSnapshot(sim, levelConfig));
          }

          if (sim.outcome === 'WON') {
            onLevelComplete?.(buildHudSnapshot(sim, levelConfig));
          } else if (sim.outcome === 'LOST') {
            onGameOver?.(buildHudSnapshot(sim, levelConfig));
          }
        }

        renderSimulation(ctx, sim, levelConfig, interactiveRef.current);
      }

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [levelConfig, isPlaying, isPaused, keysRef, onHudUpdate, onLevelComplete, onGameOver]);

  // Convert DOM pointer event to logical 1280x720 canvas coordinates
  const getCanvasPoint = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * CANVAS_WIDTH,
      y: ((e.clientY - rect.top) / rect.height) * CANVAS_HEIGHT,
    };
  };

  const handlePointerDown = (e) => {
    if (!isPlaying || isPaused || !simRef.current) return;
    const sim = simRef.current;
    const pt = getCanvasPoint(e);

    // Check if user clicked the bottom-left Gimbal Control Dial (112, CANVAS_HEIGHT - 86, radius 50)
    const dialX = 112;
    const dialY = CANVAS_HEIGHT - 86;
    if (Math.hypot(pt.x - dialX, pt.y - dialY) <= 56) {
      interactiveRef.current.draggingDial = true;
      updateGimbalFromDial(sim.gyro, pt.x - dialX, pt.y - dialY);
      return;
    }

    // Check if user clicked a Platform in Level 2 to switch primary coupling
    const clickedPlatIdx = sim.platforms.findIndex(
      (p) => Math.abs(pt.x - p.x) <= p.width / 2 + 12 && Math.abs(pt.y - p.y) <= p.height / 2 + 24
    );
    if (clickedPlatIdx !== -1 && sim.platforms.length > 1) {
      sim.activeTargetIndex = clickedPlatIdx;
      soundEngine.playClick();
      return;
    }

    // Otherwise steer the Gyroscope Vessel toward pointer position
    interactiveRef.current.draggingVessel = true;
    sim.gyro.targetX = clamp(pt.x, 95, 815);
    sim.gyro.targetY = clamp(pt.y, 115, CANVAS_HEIGHT - 115);
  };

  const handlePointerMove = (e) => {
    if (!isPlaying || isPaused || !simRef.current) return;
    const sim = simRef.current;
    const pt = getCanvasPoint(e);

    if (interactiveRef.current.draggingDial) {
      updateGimbalFromDial(sim.gyro, pt.x - 112, pt.y - (CANVAS_HEIGHT - 86));
      return;
    }

    if (interactiveRef.current.draggingVessel) {
      sim.gyro.targetX = clamp(pt.x, 95, 815);
      sim.gyro.targetY = clamp(pt.y, 115, CANVAS_HEIGHT - 115);
    }
  };

  const handlePointerUp = () => {
    interactiveRef.current.draggingDial = false;
    interactiveRef.current.draggingVessel = false;
  };

  const handleWheel = (e) => {
    if (!isPlaying || isPaused || !simRef.current) return;
    e.preventDefault();
    const delta = e.deltaY < 0 ? 5 : -5;
    simRef.current.gyro.stabilizationForce = clamp(
      simRef.current.gyro.stabilizationForce + delta,
      PHYSICS.MIN_FORCE,
      PHYSICS.MAX_FORCE
    );
  };

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '1280px',
        aspectRatio: '16 / 9',
        margin: '0 auto',
        borderRadius: '14px',
        overflow: 'hidden',
        border: '1px solid rgba(34, 211, 238, 0.35)',
        boxShadow: '0 20px 65px rgba(0, 0, 0, 0.72), 0 0 30px rgba(6, 182, 212, 0.16)',
      }}
    >
      <canvas
        ref={canvasRef}
        width={CANVAS_WIDTH}
        height={CANVAS_HEIGHT}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        onWheel={handleWheel}
        style={{
          width: '100%',
          height: '100%',
          display: 'block',
          cursor: 'crosshair',
          touchAction: 'none',
        }}
      />
    </div>
  );
}

function updateGimbalFromDial(gyro, dx, dy) {
  // Top of dial (-90deg) = 0 deg gimbal; left = negative; right = positive
  const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
  let normalized = angleDeg;
  if (normalized > 180) normalized -= 360;
  gyro.gimbalAngleDeg = clamp(normalized, -PHYSICS.GIMBAL_MAX_ANGLE, PHYSICS.GIMBAL_MAX_ANGLE);
}

function buildHudSnapshot(sim, levelConfig) {
  const avgStability =
    sim.platforms.reduce((sum, p) => sum + p.stability, 0) / sim.platforms.length;
  const activePlat = sim.platforms[sim.activeTargetIndex] || sim.platforms[0];
  const primaryBarrier = sim.barriers[0];

  const activeTutorial = (levelConfig.tutorials || []).find(
    (tut) => sim.elapsedTime >= tut.timeStart && sim.elapsedTime <= tut.timeEnd
  );

  return {
    levelId: sim.levelId,
    levelName: sim.levelName,
    score: Math.round(sim.score),
    comboMultiplier: sim.comboMultiplier,
    remainingTime: sim.remainingTime,
    elapsedTime: sim.elapsedTime,
    holdProgress: sim.holdProgress,
    requiredHoldDuration: sim.requiredHoldDuration,
    holdPct: Math.min(100, (sim.holdProgress / sim.requiredHoldDuration) * 100),
    gimbalAngleDeg: sim.gyro.gimbalAngleDeg,
    stabilizationForce: sim.gyro.stabilizationForce,
    rotorRpm: Math.round(sim.gyro.rotorRpm),
    activeTargetName: activePlat.name,
    platformTiltDeg: activePlat.tiltDeg,
    stabilityPct: avgStability,
    platforms: sim.platforms.map((p) => ({
      id: p.id,
      name: p.name,
      stability: p.stability,
      tiltDeg: p.tiltDeg,
      isSafe: p.isSafe,
    })),
    barrierPhase: primaryBarrier ? primaryBarrier.currentPhase : 'CYAN',
    barrierCountdown: primaryBarrier ? primaryBarrier.phaseTimeRemaining : 0,
    barriers: sim.barriers.map((b) => ({
      id: b.id,
      label: b.label,
      phase: b.currentPhase,
      remaining: b.phaseTimeRemaining,
    })),
    tutorialText: activeTutorial ? activeTutorial.text : '',
    stats: { ...sim.stats },
    endReason: sim.endReason,
  };
}
