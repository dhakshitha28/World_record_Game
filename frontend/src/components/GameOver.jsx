import React from 'react';
import { AlertTriangle, Home, RotateCcw } from 'lucide-react';

export default function GameOver({ hud, onRestart, onMainMenu }) {
  if (!hud) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 45,
        background: 'rgba(15, 4, 8, 0.8)',
        backdropFilter: 'blur(10px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
      }}
    >
      <div
        className="glass-panel-strong"
        style={{
          width: '100%',
          maxWidth: '480px',
          padding: '30px',
          textAlign: 'center',
          borderColor: 'rgba(239, 68, 68, 0.6)',
        }}
      >
        <div
          style={{
            width: '58px',
            height: '58px',
            borderRadius: '50%',
            background: 'rgba(239, 68, 68, 0.16)',
            border: '2px solid #ef4444',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 12px auto',
          }}
        >
          <AlertTriangle size={30} color="#ef4444" />
        </div>

        <div className="font-mono" style={{ color: '#ef4444', fontSize: '0.82rem', fontWeight: 700 }}>
          HYDRAULIC FAILURE · LEVEL {hud.levelId}
        </div>
        <h2 className="font-display" style={{ fontSize: '1.75rem', margin: '6px 0 8px 0', color: '#fee2e2' }}>
          GAME OVER
        </h2>
        <p style={{ color: '#fecaca', fontSize: '0.95rem', marginBottom: '18px' }}>
          {hud.endReason || 'Platform stability exceeded critical thresholds.'}
        </p>

        <div
          className="glass-panel"
          style={{
            padding: '14px',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '10px',
            textAlign: 'left',
            marginBottom: '20px',
            fontSize: '0.92rem',
          }}
        >
          <div>
            Score Earned: <strong className="font-mono" style={{ color: '#22d3ee' }}>{hud.score.toLocaleString()}</strong>
          </div>
          <div>
            Lock Progress: <strong className="font-mono" style={{ color: '#f59e0b' }}>{Math.round(hud.holdPct)}%</strong>
          </div>
          <div>
            Jolts Survived: <strong className="font-mono">{hud.stats?.joltsSurvived || 0}</strong>
          </div>
          <div>
            Red / Lock Hits:{' '}
            <strong className="font-mono" style={{ color: '#fca5a5' }}>
              {(hud.stats?.redHits || 0) + (hud.stats?.floodgateHits || 0)}
            </strong>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
          <button type="button" className="btn-hydra btn-hydra-danger" onClick={onRestart}>
            <RotateCcw size={16} /> TRY AGAIN (R)
          </button>
          <button type="button" className="btn-hydra btn-hydra-ghost" onClick={onMainMenu}>
            <Home size={16} /> MAIN MENU
          </button>
        </div>
      </div>
    </div>
  );
}
