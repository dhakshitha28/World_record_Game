import React from 'react';
import { Pause, Play, RotateCcw, ShieldAlert, ShieldCheck, Timer, Volume2, VolumeX } from 'lucide-react';
import { PHASE_COLORS } from '../game/constants.js';

export default function GameHUD({
  hud,
  isPaused,
  soundEnabled,
  onTogglePause,
  onRestart,
  onToggleSound,
  onAdjustForce,
  onNudgeGimbal,
}) {
  if (!hud) return null;

  const barrierStyle = PHASE_COLORS[hud.barrierPhase] || PHASE_COLORS.CYAN;
  const stabilityColor =
    hud.stabilityPct >= 55 ? '#10b981' : hud.stabilityPct >= 28 ? '#f59e0b' : '#ef4444';

  return (
    <div style={{ width: '100%', maxWidth: '1280px', margin: '0 auto 10px auto' }}>
      {/* Top Telemetry Bar */}
      <div
        className="glass-panel"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
          gap: '10px',
          padding: '10px 14px',
          alignItems: 'center',
          marginBottom: '8px',
        }}
      >
        {/* Level & Target Status */}
        <div>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', letterSpacing: '0.1em' }}>
            LEVEL {hud.levelId} · {hud.levelName.toUpperCase()}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '2px' }}>
            <span className="font-display" style={{ fontSize: '0.95rem', color: '#22d3ee', fontWeight: 700 }}>
              LOCK {Math.round(hud.holdPct)}%
            </span>
            <div style={{ flex: 1, height: '7px', background: 'rgba(15, 23, 42, 0.9)', borderRadius: '4px', overflow: 'hidden' }}>
              <div
                style={{
                  width: `${hud.holdPct}%`,
                  height: '100%',
                  background: 'linear-gradient(90deg, #06b6d4, #10b981)',
                  transition: 'width 0.12s linear',
                }}
              />
            </div>
          </div>
        </div>

        {/* Score */}
        <div>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', letterSpacing: '0.1em' }}>SCORE</div>
          <div className="font-mono" style={{ fontSize: '1.15rem', fontWeight: 700, color: '#f0f9ff' }}>
            {hud.score.toLocaleString()}
            {hud.comboMultiplier > 1 && (
              <span style={{ fontSize: '0.75rem', color: '#22d3ee', marginLeft: '6px' }}>
                x{hud.comboMultiplier.toFixed(2)}
              </span>
            )}
          </div>
        </div>

        {/* Remaining Time */}
        <div>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', letterSpacing: '0.1em', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Timer size={12} /> REMAINING TIME
          </div>
          <div
            className="font-mono"
            style={{
              fontSize: '1.15rem',
              fontWeight: 700,
              color: hud.remainingTime <= 15 ? '#ef4444' : '#38bdf8',
            }}
          >
            {hud.remainingTime.toFixed(1)}s
          </div>
        </div>

        {/* Gyroscope Rotation & Force */}
        <div>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', letterSpacing: '0.1em' }}>
            GYRO ROTATION / FORCE
          </div>
          <div className="font-mono" style={{ fontSize: '0.95rem', fontWeight: 700, color: '#67e8f9' }}>
            {hud.gimbalAngleDeg >= 0 ? '+' : ''}
            {hud.gimbalAngleDeg.toFixed(0)}° · {Math.round(hud.stabilizationForce)}% ({hud.rotorRpm} RPM)
          </div>
        </div>

        {/* Platform Tilt & Stability */}
        <div>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', letterSpacing: '0.1em', display: 'flex', alignItems: 'center', gap: '4px' }}>
            {hud.stabilityPct >= 55 ? <ShieldCheck size={12} color="#10b981" /> : <ShieldAlert size={12} color="#f59e0b" />}
            STABILITY & TILT ({hud.activeTargetName.split(' ')[0]})
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '2px' }}>
            <span className="font-mono" style={{ fontSize: '0.95rem', fontWeight: 700, color: stabilityColor }}>
              {Math.round(hud.stabilityPct)}%
            </span>
            <span className="font-mono" style={{ fontSize: '0.82rem', color: '#cbd5e1' }}>
              ({hud.platformTiltDeg >= 0 ? '+' : ''}
              {hud.platformTiltDeg.toFixed(1)}°)
            </span>
          </div>
          <div style={{ height: '5px', background: 'rgba(15, 23, 42, 0.9)', borderRadius: '3px', overflow: 'hidden', marginTop: '3px' }}>
            <div
              style={{
                width: `${hud.stabilityPct}%`,
                height: '100%',
                background: stabilityColor,
                transition: 'width 0.1s linear',
              }}
            />
          </div>
        </div>

        {/* Barrier Phase */}
        <div>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', letterSpacing: '0.1em' }}>BARRIER PHASE</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '7px', marginTop: '2px' }}>
            <span
              style={{
                display: 'inline-block',
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                background: barrierStyle.stroke,
                boxShadow: `0 0 10px ${barrierStyle.stroke}`,
              }}
            />
            <span className="font-mono" style={{ fontSize: '0.9rem', fontWeight: 700, color: barrierStyle.stroke }}>
              {hud.barrierPhase} ({hud.barrierCountdown.toFixed(1)}s)
            </span>
          </div>
        </div>

        {/* Quick Action Buttons */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '6px' }}>
          <button
            type="button"
            className="btn-hydra btn-hydra-ghost"
            style={{ padding: '7px 11px' }}
            onClick={onToggleSound}
            title={soundEnabled ? 'Mute Sound' : 'Enable Sound'}
          >
            {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
          </button>
          <button
            type="button"
            className="btn-hydra btn-hydra-ghost"
            style={{ padding: '7px 11px' }}
            onClick={onRestart}
            title="Restart Level (R)"
          >
            <RotateCcw size={16} />
          </button>
          <button
            type="button"
            className="btn-hydra"
            style={{ padding: '7px 13px' }}
            onClick={onTogglePause}
            title="Pause / Resume (Space)"
          >
            {isPaused ? <Play size={16} /> : <Pause size={16} />}
            <span style={{ fontSize: '0.75rem' }}>{isPaused ? 'RESUME' : 'PAUSE'}</span>
          </button>
        </div>
      </div>

      {/* Guided Tutorial Strip + Interactive Mouse/Touch Quick Buttons */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '8px',
          padding: '6px 12px',
          background: 'rgba(6, 22, 46, 0.72)',
          border: '1px solid rgba(56, 189, 248, 0.22)',
          borderRadius: '10px',
          fontSize: '0.88rem',
        }}
      >
        <div style={{ color: '#67e8f9', fontWeight: 600 }}>
          {hud.tutorialText
            ? `GUIDANCE: ${hud.tutorialText}`
            : 'CONTROLS: [A/D or ←/→] Rotate Gyro · [W/S or ↑/↓] Force · [Mouse Drag] Steer / Gimbal Dial · [Space] Pause · [R] Restart · [ESC] Menu'}
        </div>
        <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
          <button
            type="button"
            className="btn-hydra btn-hydra-ghost"
            style={{ padding: '3px 9px', fontSize: '0.7rem' }}
            onClick={() => onNudgeGimbal?.(-15)}
          >
            ↺ -15°
          </button>
          <button
            type="button"
            className="btn-hydra btn-hydra-ghost"
            style={{ padding: '3px 9px', fontSize: '0.7rem' }}
            onClick={() => onNudgeGimbal?.(15)}
          >
            +15° ↻
          </button>
          <button
            type="button"
            className="btn-hydra btn-hydra-ghost"
            style={{ padding: '3px 9px', fontSize: '0.7rem' }}
            onClick={() => onAdjustForce?.(10)}
          >
            +FORCE
          </button>
          <button
            type="button"
            className="btn-hydra btn-hydra-ghost"
            style={{ padding: '3px 9px', fontSize: '0.7rem' }}
            onClick={() => onAdjustForce?.(-10)}
          >
            -FORCE
          </button>
        </div>
      </div>
    </div>
  );
}
