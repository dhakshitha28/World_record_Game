import React from 'react';
import { ArrowLeft, Compass, Play, ShieldAlert, Waves, Zap } from 'lucide-react';

export default function Tutorial({ onBack, onStartLevel1 }) {
  return (
    <div
      style={{
        position: 'relative',
        zIndex: 1,
        minHeight: '100vh',
        padding: '32px 20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div className="glass-panel-strong" style={{ width: '100%', maxWidth: '940px', padding: '28px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <div>
            <div className="font-mono" style={{ fontSize: '0.78rem', color: '#22d3ee' }}>
              OPERATOR TRAINING MANUAL
            </div>
            <h2 className="font-display" style={{ fontSize: '1.65rem', fontWeight: 800 }}>
              HOW TO PLAY HYDRA GYROSCOPE
            </h2>
          </div>
          <button type="button" className="btn-hydra btn-hydra-ghost" onClick={onBack}>
            <ArrowLeft size={16} /> BACK
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px', marginBottom: '22px' }}>
          <div className="glass-panel" style={{ padding: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#22d3ee', marginBottom: '8px' }}>
              <Compass size={18} />
              <strong className="font-display" style={{ fontSize: '0.88rem' }}>1. GYROSCOPE PRECESSION</strong>
            </div>
            <p style={{ color: '#cbd5e1', fontSize: '0.92rem', lineHeight: 1.45 }}>
              When a hydraulic jolt tilts a platform right (+°), rotate the gyroscope <strong>left (A / ←)</strong> to
              generate counter-precession torque. Tilt left (-°)? Rotate <strong>right (D / →)</strong>! Increase rotor
              RPM with <strong>W / ↑</strong> for stronger torque.
            </p>
          </div>

          <div className="glass-panel" style={{ padding: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#38bdf8', marginBottom: '8px' }}>
              <Waves size={18} />
              <strong className="font-display" style={{ fontSize: '0.88rem' }}>2. BARRIERS & LOCKS</strong>
            </div>
            <p style={{ color: '#cbd5e1', fontSize: '0.92rem', lineHeight: 1.45 }}>
              Click or drag in the canal with your <strong>Mouse</strong> to pilot the gyroscope vessel. Pass through{' '}
              <strong style={{ color: '#22d3ee' }}>CYAN</strong> barriers for bonus score & stability, time{' '}
              <strong style={{ color: '#f59e0b' }}>AMBER</strong> carefully, and avoid{' '}
              <strong style={{ color: '#ef4444' }}>RED</strong> zones & sliding Silted Floodgate Locks!
            </p>
          </div>

          <div className="glass-panel" style={{ padding: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#10b981', marginBottom: '8px' }}>
              <Zap size={18} />
              <strong className="font-display" style={{ fontSize: '0.88rem' }}>3. DUAL-LANE DELTA (LVL 2)</strong>
            </div>
            <p style={{ color: '#cbd5e1', fontSize: '0.92rem', lineHeight: 1.45 }}>
              In Level 2, position the gyroscope near the North or South lane—or click platforms / press{' '}
              <strong>1, 2, Tab</strong>—to focus precession coupling and hold <strong>both</strong> platforms above 55%
              stability!
            </p>
          </div>
        </div>

        <div
          className="glass-panel"
          style={{
            padding: '14px 18px',
            marginBottom: '20px',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: '12px',
            fontSize: '0.9rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#fcd34d' }}>
            <ShieldAlert size={18} />
            <span>
              <strong>Win:</strong> Reach 100% Stabilization Lock before the mission timer hits 0s.{' '}
              <strong>Lose:</strong> Any platform drops to 15% stability or timer expires.
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
          <button type="button" className="btn-hydra btn-hydra-primary" onClick={onStartLevel1}>
            <Play size={16} /> START AQUEDUCT TRAINING (LEVEL 1)
          </button>
        </div>
      </div>
    </div>
  );
}
