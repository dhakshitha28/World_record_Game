import React from 'react';
import { Home, Play, RotateCcw } from 'lucide-react';

export default function PauseMenu({ levelName, onResume, onRestart, onMainMenu }) {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 40,
        background: 'rgba(2, 8, 20, 0.72)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
      }}
    >
      <div className="glass-panel-strong" style={{ width: '100%', maxWidth: '420px', padding: '28px', textAlign: 'center' }}>
        <div className="font-mono" style={{ color: '#22d3ee', fontSize: '0.8rem', marginBottom: '6px' }}>
          SIMULATION SUSPENDED
        </div>
        <h2 className="font-display" style={{ fontSize: '1.65rem', marginBottom: '6px' }}>
          PAUSED
        </h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '22px' }}>{levelName}</p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '11px' }}>
          <button type="button" className="btn-hydra btn-hydra-primary" onClick={onResume}>
            <Play size={16} /> RESUME (SPACE)
          </button>
          <button type="button" className="btn-hydra" onClick={onRestart}>
            <RotateCcw size={16} /> RESTART LEVEL (R)
          </button>
          <button type="button" className="btn-hydra btn-hydra-ghost" onClick={onMainMenu}>
            <Home size={16} /> MAIN MENU (ESC)
          </button>
        </div>
      </div>
    </div>
  );
}
