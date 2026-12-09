import React from 'react';
import { ArrowRight, Award, Home, RotateCcw } from 'lucide-react';

export default function LevelComplete({
  hud,
  hasNextLevel,
  isFinalVictory,
  syncStatus,
  onNextLevel,
  onRestart,
  onMainMenu,
}) {
  if (!hud) return null;

  const avgStab = Math.round(hud.stabilityPct);
  const rank =
    hud.score >= 3000 ? 'S · GRAND HYDRAULIC MASTER' : hud.score >= 1800 ? 'A · PRECISION OPERATOR' : 'B · CERTIFIED ENGINEER';

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 45,
        background: 'rgba(2, 10, 24, 0.8)',
        backdropFilter: 'blur(10px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
      }}
    >
      <div className="glass-panel-strong" style={{ width: '100%', maxWidth: '520px', padding: '30px', textAlign: 'center' }}>
        <div
          style={{
            width: '58px',
            height: '58px',
            borderRadius: '50%',
            background: 'rgba(16, 185, 129, 0.16)',
            border: '2px solid #10b981',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 12px auto',
          }}
        >
          <Award size={30} color="#10b981" />
        </div>

        <div className="font-mono" style={{ color: '#10b981', fontSize: '0.82rem', fontWeight: 700 }}>
          {isFinalVictory ? 'FINAL RESULTS · ALL SECTORS STABILIZED' : `LEVEL ${hud.levelId} COMPLETED`}
        </div>
        <h2 className="font-display" style={{ fontSize: '1.75rem', margin: '6px 0 8px 0' }}>
          {isFinalVictory ? 'AQUEDUCT MASTERED!' : hud.levelName.toUpperCase()}
        </h2>
        <p style={{ color: '#cbd5e1', fontSize: '0.94rem', marginBottom: '18px' }}>
          {hud.endReason || 'Stabilization targets verified within safe hydraulic tolerance.'}
        </p>

        <div
          className="glass-panel"
          style={{
            padding: '14px',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '10px',
            textAlign: 'left',
            marginBottom: '14px',
            fontSize: '0.92rem',
          }}
        >
          <div>
            Final Score: <strong className="font-mono" style={{ color: '#22d3ee' }}>{hud.score.toLocaleString()}</strong>
          </div>
          <div>
            Time Remaining: <strong className="font-mono" style={{ color: '#38bdf8' }}>{hud.remainingTime.toFixed(1)}s</strong>
          </div>
          <div>
            Final Stability: <strong className="font-mono" style={{ color: '#10b981' }}>{avgStab}%</strong>
          </div>
          <div>
            Cyan Gates: <strong className="font-mono" style={{ color: '#67e8f9' }}>{hud.stats?.cyanPasses || 0}</strong>
          </div>
          <div style={{ gridColumn: 'span 2', color: '#a5f3fc' }}>
            Performance Rating: <strong className="font-display">{rank}</strong>
          </div>
        </div>

        {syncStatus && (
          <div className="font-mono" style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
            {syncStatus}
          </div>
        )}

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center' }}>
          {hasNextLevel && (
            <button type="button" className="btn-hydra btn-hydra-primary" onClick={onNextLevel}>
              NEXT LEVEL <ArrowRight size={16} />
            </button>
          )}
          <button type="button" className="btn-hydra" onClick={onRestart}>
            <RotateCcw size={16} /> REPLAY
          </button>
          <button type="button" className="btn-hydra btn-hydra-ghost" onClick={onMainMenu}>
            <Home size={16} /> MAIN MENU
          </button>
        </div>
      </div>
    </div>
  );
}
