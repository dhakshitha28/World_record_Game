import React from 'react';
import { ArrowLeft, Volume2, VolumeX } from 'lucide-react';

export default function Settings({
  soundEnabled,
  volume,
  onToggleSound,
  onChangeVolume,
  onBack,
}) {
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
      <div className="glass-panel-strong" style={{ width: '100%', maxWidth: '520px', padding: '28px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '22px' }}>
          <div>
            <div className="font-mono" style={{ fontSize: '0.78rem', color: '#22d3ee' }}>
              SYSTEM CONFIGURATION
            </div>
            <h2 className="font-display" style={{ fontSize: '1.6rem', fontWeight: 800 }}>
              SETTINGS
            </h2>
          </div>
          <button type="button" className="btn-hydra btn-hydra-ghost" onClick={onBack}>
            <ArrowLeft size={16} /> BACK
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div
            className="glass-panel"
            style={{
              padding: '16px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div>
              <div style={{ fontWeight: 700, fontSize: '1.05rem' }}>Acoustic Telemetry (Sound Effects)</div>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                Synthesized jolt alerts, barrier shifts, and completion chimes
              </div>
            </div>
            <button type="button" className="btn-hydra" onClick={onToggleSound}>
              {soundEnabled ? <Volume2 size={17} /> : <VolumeX size={17} />}
              {soundEnabled ? 'ON' : 'OFF'}
            </button>
          </div>

          <div className="glass-panel" style={{ padding: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span style={{ fontWeight: 700 }}>Master Audio Volume</span>
              <span className="font-mono" style={{ color: '#22d3ee' }}>
                {Math.round(volume * 100)}%
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={(e) => onChangeVolume(parseFloat(e.target.value))}
              style={{ width: '100%', accentColor: '#22d3ee', cursor: 'pointer' }}
            />
          </div>

          <div className="glass-panel" style={{ padding: '16px', fontSize: '0.9rem', color: '#cbd5e1' }}>
            <div className="font-display" style={{ fontSize: '0.8rem', color: '#38bdf8', marginBottom: '6px' }}>
              CONTROL BINDINGS
            </div>
            <div>Rotate Gyroscope: A / D or Left / Right Arrow</div>
            <div>Stabilization Force: W / S or Up / Down Arrow or Mouse Wheel</div>
            <div>Aqueduct Navigation & Gimbal Dial: Mouse Click & Drag</div>
            <div>Pause: Space · Restart: R · Menu: ESC</div>
          </div>
        </div>
      </div>
    </div>
  );
}
