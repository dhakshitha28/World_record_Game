import React, { useState } from 'react';
import {
  Award,
  BookOpen,
  Compass,
  Layers,
  LogIn,
  LogOut,
  Play,
  Settings as SettingsIcon,
  UserPlus,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { GAME_ID, GAME_TITLE } from '../game/constants.js';

export default function MainMenu({
  player,
  leaderboard,
  backendStatus,
  soundEnabled,
  onPlayGame,
  onOpenLevels,
  onOpenTutorial,
  onOpenSettings,
  onToggleSound,
  onAuthLogin,
  onAuthRegister,
  onLogout,
}) {
  const [authMode, setAuthMode] = useState('login');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authBusy, setAuthBusy] = useState(false);

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthBusy(true);
    try {
      if (authMode === 'login') {
        await onAuthLogin({ usernameOrEmail: username, password });
      } else {
        await onAuthRegister({ username, email, password });
      }
      setPassword('');
    } catch (err) {
      setAuthError(err.message || 'Authentication failed.');
    } finally {
      setAuthBusy(false);
    }
  };

  return (
    <div
      style={{
        position: 'relative',
        zIndex: 1,
        minHeight: '100vh',
        padding: '28px 20px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '1160px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(330px, 1fr))',
          gap: '24px',
          alignItems: 'stretch',
        }}
      >
        {/* Left: Hero Title, Actions & Instructions */}
        <div className="glass-panel-strong" style={{ padding: '32px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
            <span
              className="font-mono"
              style={{
                fontSize: '0.78rem',
                padding: '4px 10px',
                borderRadius: '999px',
                background: 'rgba(34, 211, 238, 0.14)',
                border: '1px solid rgba(34, 211, 238, 0.4)',
                color: '#67e8f9',
              }}
            >
              PROJECT {GAME_ID} · SIMULATION
            </span>
            <button
              type="button"
              className="btn-hydra btn-hydra-ghost"
              style={{ padding: '7px 12px', fontSize: '0.74rem' }}
              onClick={onToggleSound}
            >
              {soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
              {soundEnabled ? 'SOUND ON' : 'SOUND OFF'}
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '12px' }}>
            <div
              className="animate-float"
              style={{
                width: '62px',
                height: '62px',
                borderRadius: '50%',
                border: '3px solid #22d3ee',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 24px rgba(34, 211, 238, 0.45)',
                flexShrink: 0,
              }}
            >
              <Compass size={32} color="#67e8f9" />
            </div>
            <div>
              <h1
                className="font-display"
                style={{
                  fontSize: 'clamp(1.75rem, 3.2vw, 2.6rem)',
                  fontWeight: 900,
                  letterSpacing: '0.06em',
                  background: 'linear-gradient(90deg, #e0f2fe, #22d3ee, #38bdf8)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                {GAME_TITLE}
              </h1>
              <p style={{ color: 'var(--text-muted)', fontSize: '1.02rem', fontWeight: 500 }}>
                Confluent-Canal Gyroscope · Precession-Driven Hydraulic Stabilization
              </p>
            </div>
          </div>

          <p style={{ color: '#cbd5e1', lineHeight: 1.5, marginBottom: '22px', fontSize: '0.98rem' }}>
            Pilot the confluent-canal gyroscope inside a futuristic braided delta aqueduct. Counteract seismic
            hydraulic jolts using angular-momentum precession, navigate dynamic Cyan/Amber/Red barriers, and keep
            floating stabilization platforms balanced before time expires.
          </p>

          {/* Main Action Buttons */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '22px' }}>
            <button
              type="button"
              className="btn-hydra btn-hydra-primary animate-pulse-glow"
              style={{ gridColumn: 'span 2', padding: '14px 20px', fontSize: '1rem' }}
              onClick={onPlayGame}
            >
              <Play size={19} /> PLAY GAME
            </button>
            <button type="button" className="btn-hydra" onClick={onOpenLevels}>
              <Layers size={17} /> LEVEL SELECTION
            </button>
            <button type="button" className="btn-hydra" onClick={onOpenTutorial}>
              <BookOpen size={17} /> HOW TO PLAY
            </button>
            <button
              type="button"
              className="btn-hydra btn-hydra-ghost"
              style={{ gridColumn: 'span 2' }}
              onClick={onOpenSettings}
            >
              <SettingsIcon size={17} /> SETTINGS & CALIBRATION
            </button>
          </div>

          {/* Quick Instructions Box */}
          <div
            style={{
              padding: '12px 14px',
              borderRadius: '10px',
              background: 'rgba(4, 15, 34, 0.72)',
              border: '1px solid rgba(56, 189, 248, 0.2)',
              fontSize: '0.88rem',
              color: '#bae6fd',
            }}
          >
            <div className="font-display" style={{ fontSize: '0.75rem', color: '#22d3ee', marginBottom: '6px' }}>
              FLIGHT BRIEFING · QUICK CONTROLS
            </div>
            <div>• <strong>A / D</strong> or <strong>← / →</strong>: Rotate gyroscope gimbal left/right</div>
            <div>• <strong>W / S</strong> or <strong>↑ / ↓</strong>: Increase / reduce stabilization force</div>
            <div>• <strong>Mouse Drag / Wheel</strong>: Steer aqueduct lanes, drag gimbal dial, adjust force</div>
            <div>• <strong>Space / R / ESC</strong>: Pause, Restart, or Return to Menu</div>
          </div>
        </div>

        {/* Right: Pilot Profile & Live Leaderboard */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Pilot Account Card */}
          <div className="glass-panel" style={{ padding: '22px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <span className="font-display" style={{ fontSize: '0.9rem', color: '#22d3ee' }}>
                OPERATOR TERMINAL
              </span>
              <span
                className="font-mono"
                style={{
                  fontSize: '0.72rem',
                  color: backendStatus === 'online' ? '#10b981' : '#f59e0b',
                }}
              >
                ● API {backendStatus === 'online' ? 'CONNECTED' : 'OFFLINE READY'}
              </span>
            </div>

            {player ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontSize: '1.15rem', fontWeight: 700, color: '#f0f9ff' }}>
                      {player.username}
                    </div>
                    <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                      Highest Level: {player.highestCompletedLevel || 0} · Total Score:{' '}
                      <strong style={{ color: '#22d3ee' }}>{player.totalScore || 0}</strong>
                    </div>
                  </div>
                  <button type="button" className="btn-hydra btn-hydra-ghost" onClick={onLogout}>
                    <LogOut size={15} /> LOGOUT
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleAuthSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    type="button"
                    className={`btn-hydra ${authMode === 'login' ? 'btn-hydra-primary' : 'btn-hydra-ghost'}`}
                    style={{ flex: 1, padding: '7px', fontSize: '0.75rem' }}
                    onClick={() => setAuthMode('login')}
                  >
                    <LogIn size={14} /> LOGIN
                  </button>
                  <button
                    type="button"
                    className={`btn-hydra ${authMode === 'register' ? 'btn-hydra-primary' : 'btn-hydra-ghost'}`}
                    style={{ flex: 1, padding: '7px', fontSize: '0.75rem' }}
                    onClick={() => setAuthMode('register')}
                  >
                    <UserPlus size={14} /> REGISTER
                  </button>
                </div>

                <input
                  className="hydra-input"
                  placeholder={authMode === 'login' ? 'Username or Email' : 'Operator Username'}
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
                {authMode === 'register' && (
                  <input
                    className="hydra-input"
                    type="email"
                    placeholder="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                )}
                <input
                  className="hydra-input"
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />

                {authError && (
                  <div style={{ color: '#fca5a5', fontSize: '0.85rem' }}>{authError}</div>
                )}

                <button type="submit" className="btn-hydra" disabled={authBusy}>
                  {authBusy ? 'SYNCING...' : authMode === 'login' ? 'CONNECT PROFILE' : 'CREATE OPERATOR'}
                </button>
              </form>
            )}
          </div>

          {/* Top Leaderboard */}
          <div className="glass-panel" style={{ padding: '22px', flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
              <Award size={18} color="#22d3ee" />
              <span className="font-display" style={{ fontSize: '0.9rem', color: '#22d3ee' }}>
                WORLD RECORD LEADERBOARD
              </span>
            </div>

            {leaderboard.length === 0 ? (
              <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                No recorded runs yet. Complete Aqueduct Training to claim Rank #1!
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
                {leaderboard.slice(0, 6).map((entry, idx) => (
                  <div
                    key={`${entry.username}-${idx}`}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '8px 12px',
                      borderRadius: '8px',
                      background: idx === 0 ? 'rgba(34, 211, 238, 0.14)' : 'rgba(6, 18, 38, 0.6)',
                      border: '1px solid rgba(56, 189, 248, 0.16)',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span className="font-mono" style={{ color: '#38bdf8', fontWeight: 700 }}>
                        #{idx + 1}
                      </span>
                      <span style={{ fontWeight: 600 }}>{entry.username}</span>
                    </div>
                    <div className="font-mono" style={{ color: '#67e8f9', fontWeight: 700 }}>
                      {Number(entry.score || 0).toLocaleString()} pts
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
