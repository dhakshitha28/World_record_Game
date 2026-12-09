import React from 'react';
import { ArrowLeft, CheckCircle2, Play, Shield } from 'lucide-react';
import { LEVELS } from '../game/levels.js';

export default function LevelSelection({ highestCompletedLevel, onSelectLevel, onBack }) {
  return (
    <div
      style={{
        position: 'relative',
        zIndex: 1,
        minHeight: '100vh',
        padding: '32px 20px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div className="glass-panel-strong" style={{ width: '100%', maxWidth: '960px', padding: '28px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '22px' }}>
          <div>
            <div className="font-mono" style={{ fontSize: '0.78rem', color: '#22d3ee' }}>
              AQUEDUCT SECTOR SELECT
            </div>
            <h2 className="font-display" style={{ fontSize: '1.7rem', fontWeight: 800 }}>
              CHOOSE SIMULATION LEVEL
            </h2>
          </div>
          <button type="button" className="btn-hydra btn-hydra-ghost" onClick={onBack}>
            <ArrowLeft size={16} /> BACK TO MENU
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '18px' }}>
          {LEVELS.map((lvl) => {
            const completed = highestCompletedLevel >= lvl.id;
            return (
              <div
                key={lvl.id}
                className="glass-panel"
                style={{
                  padding: '22px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '14px',
                  borderColor: completed ? 'rgba(16, 185, 129, 0.5)' : 'rgba(34, 211, 238, 0.35)',
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <span className="font-mono" style={{ color: '#38bdf8', fontSize: '0.82rem', fontWeight: 700 }}>
                      {lvl.code} · {lvl.difficulty.toUpperCase()}
                    </span>
                    {completed && (
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                          fontSize: '0.78rem',
                          color: '#10b981',
                          fontWeight: 700,
                        }}
                      >
                        <CheckCircle2 size={15} /> CLEARED
                      </span>
                    )}
                  </div>

                  <h3 className="font-display" style={{ fontSize: '1.25rem', marginBottom: '8px', color: '#f0f9ff' }}>
                    {lvl.name}
                  </h3>
                  <p style={{ color: '#cbd5e1', fontSize: '0.94rem', lineHeight: 1.45, marginBottom: '12px' }}>
                    {lvl.description}
                  </p>

                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: '8px',
                      fontSize: '0.82rem',
                      color: 'var(--text-muted)',
                      background: 'rgba(4, 14, 30, 0.65)',
                      padding: '10px',
                      borderRadius: '8px',
                    }}
                  >
                    <div>Platforms: <strong style={{ color: '#e0f2fe' }}>{lvl.platforms.length}</strong></div>
                    <div>Barriers: <strong style={{ color: '#e0f2fe' }}>{lvl.barriers.length}</strong></div>
                    <div>Hold Target: <strong style={{ color: '#22d3ee' }}>{lvl.requiredHoldDuration}s</strong></div>
                    <div>Timer: <strong style={{ color: '#38bdf8' }}>{lvl.missionDuration}s</strong></div>
                  </div>
                </div>

                <button
                  type="button"
                  className="btn-hydra btn-hydra-primary"
                  onClick={() => onSelectLevel(lvl.id)}
                >
                  <Play size={16} /> LAUNCH {lvl.code}
                </button>
              </div>
            );
          })}
        </div>

        <div
          style={{
            marginTop: '18px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '0.86rem',
            color: 'var(--text-muted)',
          }}
        >
          <Shield size={15} color="#22d3ee" />
          Both levels are unlocked for training and World Record speed-stabilization runs.
        </div>
      </div>
    </div>
  );
}
