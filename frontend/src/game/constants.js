export const GAME_ID = 'G1692';
export const GAME_TITLE = 'HYDRA GYROSCOPE';

export const CANVAS_WIDTH = 1280;
export const CANVAS_HEIGHT = 720;

export const BARRIER_PHASES = {
  CYAN: 'CYAN',
  AMBER: 'AMBER',
  RED: 'RED',
};

export const PHASE_COLORS = {
  CYAN: {
    stroke: '#22d3ee',
    fill: 'rgba(6, 182, 212, 0.22)',
    glow: 'rgba(34, 211, 238, 0.75)',
    label: 'SAFE PASSAGE',
  },
  AMBER: {
    stroke: '#f59e0b',
    fill: 'rgba(245, 158, 11, 0.24)',
    glow: 'rgba(245, 158, 11, 0.75)',
    label: 'CAUTION / TURBULENCE',
  },
  RED: {
    stroke: '#ef4444',
    fill: 'rgba(239, 68, 68, 0.26)',
    glow: 'rgba(239, 68, 68, 0.8)',
    label: 'DANGER ZONE',
  },
};

export const GAME_STATES = {
  MAIN_MENU: 'MAIN_MENU',
  LEVEL_SELECTION: 'LEVEL_SELECTION',
  TUTORIAL: 'TUTORIAL',
  PLAYING: 'PLAYING',
  PAUSED: 'PAUSED',
  LEVEL_COMPLETED: 'LEVEL_COMPLETED',
  GAME_OVER: 'GAME_OVER',
  FINAL_RESULTS: 'FINAL_RESULTS',
  SETTINGS: 'SETTINGS',
};

export const PHYSICS = {
  // Gyroscope controls
  GIMBAL_TURN_SPEED: 135, // deg/sec
  GIMBAL_MAX_ANGLE: 80, // deg
  FORCE_CHANGE_SPEED: 58, // %/sec
  MIN_FORCE: 10,
  MAX_FORCE: 100,

  // Rotor angular velocity scaling
  MIN_ROTOR_RPM: 400,
  MAX_ROTOR_RPM: 3600,
  MOMENT_OF_INERTIA: 0.045,

  // Platform tilt & stabilization
  MAX_TILT_DEG: 42,
  SAFE_TILT_DEG: 13.5,
  SAFE_STABILITY_PCT: 55,
  CRITICAL_STABILITY_PCT: 15,

  // Vessel motion along confluent canals
  VESSEL_ACCEL: 950,
  VESSEL_DAMPING: 0.9,
  VESSEL_RADIUS: 30,
};
