import test from 'node:test';
import assert from 'node:assert/strict';
import { BARRIER_PHASES, PHYSICS } from '../constants.js';
import { getLevelById } from '../levels.js';
import {
  computePrecessionTorque,
  createInitialSimulationState,
  stepSimulation,
} from '../physics.js';

const idleInput = { left: false, right: false, up: false, down: false };

test('Gyroscope rotates left/right and updates stabilization force via input', () => {
  const lvl = getLevelById(1);
  const sim = createInitialSimulationState(lvl);

  for (let i = 0; i < 15; i++) {
    stepSimulation(sim, lvl, { left: true, right: false, up: true, down: false }, 0.03);
  }
  assert.ok(sim.gyro.gimbalAngleDeg < -10, 'Gimbal should rotate negative (left)');
  assert.ok(sim.gyro.stabilizationForce > 55, 'Stabilization force should increase');

  for (let i = 0; i < 30; i++) {
    stepSimulation(sim, lvl, { left: false, right: true, up: false, down: true }, 0.03);
  }
  assert.ok(sim.gyro.gimbalAngleDeg > 0, 'Gimbal should rotate positive (right)');
});

test('Precession torque counters positive tilt when rotated left and reduces tilt angle', () => {
  const lvl = getLevelById(1);
  const sim = createInitialSimulationState(lvl);
  sim.platforms[0].tiltDeg = 18;
  sim.gyro.gimbalAngleDeg = -45;
  sim.gyro.rotorRpm = 2400;
  sim.gyro.stabilizationForce = 80;

  const torque = computePrecessionTorque(sim.gyro, 1.0);
  assert.ok(torque < 0, 'Rotating left (-45°) must produce negative restoring torque against +18° tilt');

  for (let i = 0; i < 20; i++) {
    stepSimulation(sim, lvl, { left: true, right: false, up: true, down: false }, 0.03);
  }
  assert.ok(sim.platforms[0].tiltDeg < 18, 'Platform tilt should decrease under counter-precession');
});

test('External jolt fires after countdown and affects platform velocity', () => {
  const lvl = getLevelById(1);
  const sim = createInitialSimulationState(lvl);
  sim.joltTimer = 0.05;

  // Trigger telegraph
  stepSimulation(sim, lvl, idleInput, 0.04);
  stepSimulation(sim, lvl, idleInput, 0.04);
  assert.ok(sim.pendingJolt !== null, 'Jolt should be telegraphed');

  // Step until jolt hits
  const prevSurvive = sim.stats.joltsSurvived;
  for (let i = 0; i < 50; i++) {
    stepSimulation(sim, lvl, idleInput, 0.04);
    if (sim.stats.joltsSurvived > prevSurvive) break;
  }
  assert.equal(sim.stats.joltsSurvived, prevSurvive + 1, 'External jolt should execute');
});

test('Barriers dynamically cycle CYAN -> AMBER -> RED -> CYAN', () => {
  const lvl = getLevelById(1);
  const sim = createInitialSimulationState(lvl);
  const barrier = sim.barriers[0];
  assert.equal(barrier.currentPhase, BARRIER_PHASES.CYAN);

  // Advance 6 seconds -> AMBER
  for (let i = 0; i < 150; i++) stepSimulation(sim, lvl, idleInput, 0.04);
  assert.equal(barrier.currentPhase, BARRIER_PHASES.AMBER);

  // Advance 3 seconds -> RED
  for (let i = 0; i < 75; i++) stepSimulation(sim, lvl, idleInput, 0.04);
  assert.equal(barrier.currentPhase, BARRIER_PHASES.RED);

  // Advance 4 seconds -> back to CYAN
  for (let i = 0; i < 100; i++) stepSimulation(sim, lvl, idleInput, 0.04);
  assert.equal(barrier.currentPhase, BARRIER_PHASES.CYAN);
});

test('Collision detection triggers on CYAN barrier, RED barrier, and Silted Floodgate Lock', () => {
  const lvl = getLevelById(1);
  const sim = createInitialSimulationState(lvl);
  const barrier = sim.barriers[0];

  // Move gyroscope directly onto CYAN barrier
  sim.gyro.x = barrier.x + barrier.width / 2;
  sim.gyro.y = barrier.y + barrier.height / 2;
  stepSimulation(sim, lvl, idleInput, 0.02);
  assert.equal(sim.stats.cyanPasses, 1);

  // Switch barrier to RED and reset cooldown
  barrier.currentPhase = BARRIER_PHASES.RED;
  barrier.cooldown = 0;
  sim.gyro.x = barrier.x + barrier.width / 2;
  stepSimulation(sim, lvl, idleInput, 0.02);
  assert.equal(sim.stats.redHits, 1);

  // Move onto Floodgate Lock
  const fg = sim.floodgates[0];
  sim.gyro.x = fg.x;
  sim.gyro.y = fg.currentY;
  stepSimulation(sim, lvl, idleInput, 0.02);
  assert.equal(sim.stats.floodgateHits, 1);
});

test('Level 1 and Level 2 win and lose conditions evaluate accurately', () => {
  // Win condition Level 1
  const lvl1 = getLevelById(1);
  const winSim = createInitialSimulationState(lvl1);
  winSim.holdProgress = lvl1.requiredHoldDuration - 0.02;
  winSim.platforms[0].tiltDeg = 0;
  winSim.platforms[0].stability = 95;
  stepSimulation(winSim, lvl1, idleInput, 0.04);
  assert.equal(winSim.outcome, 'WON');

  // Lose condition Level 2 (critical stability on second platform)
  const lvl2 = getLevelById(2);
  assert.equal(lvl2.platforms.length, 2);
  const loseSim = createInitialSimulationState(lvl2);
  loseSim.platforms[1].stability = PHYSICS.CRITICAL_STABILITY_PCT - 0.5;
  stepSimulation(loseSim, lvl2, idleInput, 0.02);
  assert.equal(loseSim.outcome, 'LOST');
});
