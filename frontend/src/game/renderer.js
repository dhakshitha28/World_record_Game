import { CANVAS_HEIGHT, CANVAS_WIDTH, PHASE_COLORS, PHYSICS } from './constants.js';

/**
 * Renders the futuristic braided delta aqueduct environment, animated water flow,
 * gyroscope gimbal assembly, precession coupling beams, color-coded barriers,
 * silted floodgate locks, tilting stabilization platforms, and interactive controls.
 */
export function renderSimulation(ctx, state, levelConfig, interactiveState = {}) {
  const t = state.elapsedTime;

  // 1. Deep navy blueprint background + subtle engineering grid
  const bgGrad = ctx.createLinearGradient(0, 0, 0, CANVAS_HEIGHT);
  bgGrad.addColorStop(0, '#030a17');
  bgGrad.addColorStop(0.5, '#07152b');
  bgGrad.addColorStop(1, '#030914');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  drawBlueprintGrid(ctx, t);

  // 2. Braided water canals & animated hydraulic flow streams
  drawCanals(ctx, levelConfig.canals, t, levelConfig.id);

  // 3. Precession coupling energy conduits from Gyroscope to Platforms
  drawPrecessionBeams(ctx, state, t);

  // 4. Color-coded barriers with phase countdown indicator
  drawBarriers(ctx, state.barriers, t);

  // 5. Silted floodgate locks
  drawFloodgates(ctx, state.floodgates, t);

  // 6. Tilting stabilization platforms & safe-zone tilt gauges
  drawPlatforms(ctx, state.platforms, state.activeTargetIndex, state.pendingJolt, t);

  // 7. Player Confluent-Canal Gyroscope Assembly (outer/inner gimbals + rotor)
  drawGyroscope(ctx, state.gyro, t);

  // 8. Expanding shockwaves & floating feedback labels
  drawEffects(ctx, state);

  // 9. On-canvas interactive control dial (bottom-left) for direct mouse interaction
  drawMouseControlDial(ctx, state.gyro, interactiveState);
}

function drawBlueprintGrid(ctx, t) {
  ctx.save();
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.06)';
  ctx.lineWidth = 1;
  const step = 40;
  for (let x = 0; x <= CANVAS_WIDTH; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, CANVAS_HEIGHT);
    ctx.stroke();
  }
  for (let y = 0; y <= CANVAS_HEIGHT; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(CANVAS_WIDTH, y);
    ctx.stroke();
  }

  // Subtle ambient sonar pulse in background
  const pulseR = ((t * 55) % 450) + 60;
  ctx.strokeStyle = `rgba(34, 211, 238, ${Math.max(0, 0.09 - pulseR / 5500)})`;
  ctx.beginPath();
  ctx.arc(230, 360, pulseR, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function drawCanals(ctx, canals, t, levelId) {
  ctx.save();

  // Draw braided delta crossover channels in Level 2
  if (levelId === 2) {
    ctx.strokeStyle = 'rgba(14, 165, 233, 0.22)';
    ctx.lineWidth = 56;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(210, 225);
    ctx.bezierCurveTo(360, 225, 340, 495, 510, 495);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(210, 495);
    ctx.bezierCurveTo(360, 495, 340, 225, 510, 225);
    ctx.stroke();
  }

  canals.forEach((canal) => {
    const top = canal.y - canal.height / 2;

    // Canal channel body
    const waterGrad = ctx.createLinearGradient(0, top, 0, top + canal.height);
    waterGrad.addColorStop(0, 'rgba(3, 45, 84, 0.72)');
    waterGrad.addColorStop(0.5, 'rgba(6, 78, 130, 0.58)');
    waterGrad.addColorStop(1, 'rgba(3, 45, 84, 0.72)');
    ctx.fillStyle = waterGrad;
    ctx.fillRect(60, top, CANVAS_WIDTH - 120, canal.height);

    // Concrete/alloy aqueduct walls
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(60, top);
    ctx.lineTo(CANVAS_WIDTH - 60, top);
    ctx.moveTo(60, top + canal.height);
    ctx.lineTo(CANVAS_WIDTH - 60, top + canal.height);
    ctx.stroke();

    // Animated electric blue water flow lines
    const streamCount = 6;
    for (let i = 0; i < streamCount; i++) {
      const laneY = top + ((i + 0.7) / streamCount) * canal.height;
      const offset = ((t * canal.flowSpeed + i * 190) % 240) - 120;
      ctx.strokeStyle = i % 2 === 0 ? 'rgba(56, 189, 248, 0.28)' : 'rgba(34, 211, 238, 0.18)';
      ctx.lineWidth = 2;
      ctx.setLineDash([34, 46]);
      ctx.lineDashOffset = -offset;
      ctx.beginPath();
      ctx.moveTo(75, laneY + Math.sin(t * 2 + i) * 4);
      ctx.lineTo(CANVAS_WIDTH - 75, laneY + Math.cos(t * 2 + i) * 4);
      ctx.stroke();
    }
    ctx.setLineDash([]);

    // Canal label
    ctx.fillStyle = 'rgba(125, 211, 252, 0.45)';
    ctx.font = '600 11px Orbitron, sans-serif';
    ctx.fillText(canal.label, 78, top + 18);
  });

  ctx.restore();
}

function drawPrecessionBeams(ctx, state, t) {
  const { gyro, platforms, activeTargetIndex } = state;
  ctx.save();

  platforms.forEach((p, idx) => {
    const isFocused = platforms.length === 1 || idx === activeTargetIndex;
    const torqueStrength = Math.min(1, Math.abs(p.precessionTorque) / 22);
    const beamAlpha = isFocused ? 0.35 + torqueStrength * 0.45 : 0.16;

    ctx.strokeStyle = p.isSafe
      ? `rgba(34, 211, 238, ${beamAlpha})`
      : `rgba(245, 158, 11, ${beamAlpha})`;
    ctx.lineWidth = isFocused ? 3 + torqueStrength * 3 : 1.5;
    ctx.setLineDash([12, 10]);
    ctx.lineDashOffset = -t * 95;

    ctx.beginPath();
    ctx.moveTo(gyro.x, gyro.y);
    const ctrlX = (gyro.x + p.x) / 2;
    const ctrlY = gyro.y + Math.sin((gyro.gimbalAngleDeg * Math.PI) / 180) * 55;
    ctx.quadraticCurveTo(ctrlX, ctrlY, p.x - p.width / 2 + 12, p.y);
    ctx.stroke();
  });

  ctx.setLineDash([]);
  ctx.restore();
}

function drawBarriers(ctx, barriers, t) {
  ctx.save();
  barriers.forEach((b) => {
    const style = PHASE_COLORS[b.currentPhase];
    const ratio = Math.max(0, Math.min(1, b.phaseTimeRemaining / b.phaseDuration));

    // Glowing barrier field
    ctx.shadowColor = style.glow;
    ctx.shadowBlur = 16;
    ctx.fillStyle = style.fill;
    ctx.strokeStyle = style.stroke;
    ctx.lineWidth = 2.5;
    ctx.fillRect(b.x, b.y, b.width, b.height);
    ctx.strokeRect(b.x, b.y, b.width, b.height);
    ctx.shadowBlur = 0;

    // Animated energy chevrons inside barrier
    ctx.strokeStyle = style.stroke;
    ctx.lineWidth = 1.6;
    const step = 28;
    const shift = (t * 45) % step;
    for (let y = b.y + shift; y < b.y + b.height - 6; y += step) {
      ctx.beginPath();
      ctx.moveTo(b.x + 4, y + 6);
      ctx.lineTo(b.x + b.width / 2, y);
      ctx.lineTo(b.x + b.width - 4, y + 6);
      ctx.stroke();
    }

    // Visual Countdown Badge above barrier
    const cx = b.x + b.width / 2;
    const cy = b.y - 26;
    ctx.fillStyle = 'rgba(4, 13, 28, 0.9)';
    ctx.strokeStyle = style.stroke;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(cx - 46, cy - 16, 92, 30, 8);
    ctx.fill();
    ctx.stroke();

    // Countdown progress bar inside badge
    ctx.fillStyle = style.stroke;
    ctx.fillRect(cx - 40, cy + 8, 80 * ratio, 3);

    ctx.fillStyle = '#f0f9ff';
    ctx.font = '700 11px JetBrains Mono, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`${b.currentPhase} ${b.phaseTimeRemaining.toFixed(1)}s`, cx, cy + 2);
  });
  ctx.restore();
}

function drawFloodgates(ctx, floodgates, t) {
  ctx.save();
  floodgates.forEach((fg) => {
    const x = fg.x - fg.width / 2;
    const y = fg.currentY - fg.height / 2;

    // Mechanical silted lock body
    const grad = ctx.createLinearGradient(x, y, x + fg.width, y + fg.height);
    grad.addColorStop(0, '#334155');
    grad.addColorStop(0.5, '#78350f');
    grad.addColorStop(1, '#1e293b');
    ctx.fillStyle = grad;
    ctx.strokeStyle = '#f97316';
    ctx.lineWidth = 2.5;

    ctx.beginPath();
    ctx.roundRect(x, y, fg.width, fg.height, 6);
    ctx.fill();
    ctx.stroke();

    // Hazard diagonal stripes
    ctx.strokeStyle = 'rgba(249, 115, 22, 0.55)';
    ctx.lineWidth = 3;
    for (let sy = y + 10; sy < y + fg.height - 8; sy += 16) {
      ctx.beginPath();
      ctx.moveTo(x + 6, sy);
      ctx.lineTo(x + fg.width - 6, sy + 8);
      ctx.stroke();
    }

    // Pulsing warning beacon
    const pulse = 0.5 + 0.5 * Math.sin(t * 7);
    ctx.fillStyle = `rgba(239, 68, 68, ${0.4 + pulse * 0.6})`;
    ctx.beginPath();
    ctx.arc(fg.x, fg.currentY, 6, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#fdba74';
    ctx.font = '700 10px Orbitron, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('LOCK', fg.x, y - 7);
  });
  ctx.restore();
}

function drawPlatforms(ctx, platforms, activeTargetIndex, pendingJolt, t) {
  ctx.save();
  platforms.forEach((p, idx) => {
    const isJoltTarget = pendingJolt && pendingJolt.targetIndex === idx;

    // Telegraph ring before external jolt hits
    if (isJoltTarget) {
      const pulse = 0.4 + 0.6 * Math.abs(Math.sin(t * 14));
      ctx.strokeStyle = `rgba(245, 158, 11, ${pulse})`;
      ctx.lineWidth = 3;
      ctx.setLineDash([8, 6]);
      ctx.beginPath();
      ctx.arc(p.x, p.y, 130, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = '#fbbf24';
      ctx.font = '700 12px Orbitron, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(
        `⚠ JOLT INCOMING (${pendingJolt.countdown.toFixed(1)}s) ${pendingJolt.direction > 0 ? '↻' : '↺'}`,
        p.x,
        p.y - 96
      );
    }

    // Safe tilt guide arc behind platform
    ctx.strokeStyle = 'rgba(34, 211, 238, 0.22)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    const safeRad = (PHYSICS.SAFE_TILT_DEG * Math.PI) / 180;
    ctx.arc(p.x, p.y, p.width / 2 + 16, -safeRad, safeRad);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.width / 2 + 16, Math.PI - safeRad, Math.PI + safeRad);
    ctx.stroke();

    // Rotate platform by its physical tiltDeg
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate((p.tiltDeg * Math.PI) / 180);

    const statusColor =
      p.stability <= 25
        ? '#ef4444'
        : p.isSafe
          ? '#10b981'
          : '#f59e0b';

    ctx.shadowColor = p.lastJoltFlash > 0 ? '#ef4444' : statusColor;
    ctx.shadowBlur = p.lastJoltFlash > 0 ? 22 : 12;

    const platGrad = ctx.createLinearGradient(-p.width / 2, -p.height / 2, p.width / 2, p.height / 2);
    platGrad.addColorStop(0, '#0f294a');
    platGrad.addColorStop(0.5, '#164e63');
    platGrad.addColorStop(1, '#0f294a');

    ctx.fillStyle = platGrad;
    ctx.strokeStyle = statusColor;
    ctx.lineWidth = platforms.length > 1 && idx === activeTargetIndex ? 3.5 : 2.2;

    ctx.beginPath();
    ctx.roundRect(-p.width / 2, -p.height / 2, p.width, p.height, 12);
    ctx.fill();
    ctx.stroke();
    ctx.shadowBlur = 0;

    // Hydraulic stabilizer struts & level bubble indicator
    ctx.fillStyle = 'rgba(3, 14, 30, 0.85)';
    ctx.fillRect(-55, -8, 110, 16);
    ctx.strokeStyle = 'rgba(125, 211, 252, 0.35)';
    ctx.lineWidth = 1;
    ctx.strokeRect(-55, -8, 110, 16);

    // Bubble moves opposite tilt
    const bubbleOffset = Math.max(-44, Math.min(44, (p.tiltDeg / PHYSICS.MAX_TILT_DEG) * 46));
    ctx.fillStyle = statusColor;
    ctx.beginPath();
    ctx.arc(bubbleOffset, 0, 5.5, 0, Math.PI * 2);
    ctx.fill();

    // Recommended counter-tilt arrow cue
    if (Math.abs(p.tiltDeg) > 5) {
      ctx.fillStyle = '#38bdf8';
      ctx.font = '700 13px Rajdhani, sans-serif';
      ctx.textAlign = 'center';
      const cue = p.tiltDeg > 0 ? '← COUNTER (A)' : 'COUNTER (D) →';
      ctx.fillText(cue, 0, -p.height / 2 - 10);
    }

    ctx.restore();

    // Platform label & numeric stability bar above/below platform
    ctx.fillStyle = '#e0f2fe';
    ctx.font = '700 12px Orbitron, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(
      `${p.name} | ${Math.round(p.stability)}% | ${p.tiltDeg >= 0 ? '+' : ''}${p.tiltDeg.toFixed(1)}°`,
      p.x,
      p.y + p.height / 2 + 28
    );

    if (platforms.length > 1) {
      ctx.fillStyle = idx === activeTargetIndex ? '#22d3ee' : 'rgba(148, 163, 184, 0.7)';
      ctx.font = '600 10px Orbitron, sans-serif';
      ctx.fillText(
        idx === activeTargetIndex ? '● PRIMARY COUPLING' : '○ CLICK OR PRESS ' + (idx + 1),
        p.x,
        p.y + p.height / 2 + 44
      );
    }
  });
  ctx.restore();
}

function drawGyroscope(ctx, gyro, t) {
  ctx.save();
  ctx.translate(gyro.x, gyro.y);

  // Outer energy aura proportional to stabilization force
  const forceRatio = gyro.stabilizationForce / 100;
  const auraGrad = ctx.createRadialGradient(0, 0, 12, 0, 0, 54 + forceRatio * 18);
  auraGrad.addColorStop(0, 'rgba(34, 211, 238, 0.38)');
  auraGrad.addColorStop(1, 'rgba(34, 211, 238, 0)');
  ctx.fillStyle = auraGrad;
  ctx.beginPath();
  ctx.arc(0, 0, 68, 0, Math.PI * 2);
  ctx.fill();

  // Outer Gimbal Ring (rotates with player gimbalAngleDeg)
  ctx.save();
  ctx.rotate(gyro.outerRingRad);
  ctx.strokeStyle = '#22d3ee';
  ctx.lineWidth = 4;
  ctx.shadowColor = 'rgba(34, 211, 238, 0.75)';
  ctx.shadowBlur = 12;
  ctx.beginPath();
  ctx.arc(0, 0, 34, 0, Math.PI * 2);
  ctx.stroke();

  // Gimbal orientation notches
  ctx.fillStyle = '#67e8f9';
  ctx.fillRect(-3, -40, 6, 10);
  ctx.fillRect(-3, 30, 6, 10);
  ctx.restore();

  // Inner Precession Ring (elliptical 3D gimbal illusion)
  ctx.save();
  ctx.rotate(gyro.innerRingRad);
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(0, 0, 25, 16 + Math.sin(t * 4) * 3, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // High-speed Rotor Core
  ctx.save();
  ctx.rotate(gyro.rotorAngleRad);
  ctx.strokeStyle = '#e0f2fe';
  ctx.lineWidth = 2.5;
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(a) * 16, Math.sin(a) * 16);
    ctx.stroke();
  }
  ctx.fillStyle = '#22d3ee';
  ctx.beginPath();
  ctx.arc(0, 0, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Numeric gimbal angle tag under gyroscope
  ctx.fillStyle = '#a5f3fc';
  ctx.font = '700 11px JetBrains Mono, monospace';
  ctx.textAlign = 'center';
  ctx.fillText(`${gyro.gimbalAngleDeg >= 0 ? '+' : ''}${Math.round(gyro.gimbalAngleDeg)}° | ${Math.round(gyro.stabilizationForce)}%`, 0, 52);

  ctx.restore();
}

function drawEffects(ctx, state) {
  ctx.save();
  state.activeWaves.forEach((w) => {
    ctx.strokeStyle = `rgba(245, 158, 11, ${w.alpha})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(w.x, w.y, w.radius, 0, Math.PI * 2);
    ctx.stroke();
  });

  state.floatingTexts.forEach((ft) => {
    ctx.globalAlpha = Math.min(1, ft.life);
    ctx.fillStyle = ft.color;
    ctx.font = '700 14px Orbitron, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(ft.text, ft.x, ft.y);
  });
  ctx.restore();
}

function drawMouseControlDial(ctx, gyro, interactiveState) {
  const cx = 112;
  const cy = CANVAS_HEIGHT - 86;
  const r = 46;

  ctx.save();
  // Dial backing
  ctx.fillStyle = 'rgba(4, 14, 30, 0.82)';
  ctx.strokeStyle = interactiveState.draggingDial ? '#22d3ee' : 'rgba(56, 189, 248, 0.45)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Tick marks
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)';
  ctx.lineWidth = 1.5;
  for (let deg = -80; deg <= 80; deg += 40) {
    const rad = ((deg - 90) * Math.PI) / 180;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(rad) * (r - 8), cy + Math.sin(rad) * (r - 8));
    ctx.lineTo(cx + Math.cos(rad) * (r - 2), cy + Math.sin(rad) * (r - 2));
    ctx.stroke();
  }

  // Gimbal pointer needle
  const needleRad = ((gyro.gimbalAngleDeg - 90) * Math.PI) / 180;
  ctx.strokeStyle = '#22d3ee';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(needleRad) * (r - 10), cy + Math.sin(needleRad) * (r - 10));
  ctx.stroke();

  ctx.fillStyle = '#38bdf8';
  ctx.beginPath();
  ctx.arc(cx, cy, 5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#7dd3fc';
  ctx.font = '700 9px Orbitron, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('GIMBAL DIAL (DRAG)', cx, cy + r + 15);
  ctx.restore();
}
