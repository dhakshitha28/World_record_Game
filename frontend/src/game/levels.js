import { BARRIER_PHASES } from './constants.js';

export const LEVELS = [
  {
    id: 1,
    code: 'LVL-01',
    name: 'Aqueduct Training',
    difficulty: 'Easy',
    description:
      'Learn confluent-canal gyroscope precession. Counter small hydraulic jolts, navigate through Cyan barrier phases, and keep the Alpha platform stable.',
    missionDuration: 75, // seconds total timer
    requiredHoldDuration: 30, // seconds of safe stability required to win
    canals: [
      {
        id: 'main-canal',
        y: 360,
        height: 290,
        flowSpeed: 65,
        label: 'PRIMARY CONFLUENT AQUEDUCT',
      },
    ],
    platforms: [
      {
        id: 'alpha',
        name: 'ALPHA PLATFORM',
        x: 950,
        y: 360,
        width: 230,
        height: 76,
        lane: 'center',
        initialTilt: 6,
        initialStability: 88,
        damping: 0.92,
      },
    ],
    barriers: [
      {
        id: 'b1-gate',
        x: 520,
        y: 225,
        width: 28,
        height: 270,
        phaseIndex: 0,
        phases: [
          { type: BARRIER_PHASES.CYAN, duration: 5.5 },
          { type: BARRIER_PHASES.AMBER, duration: 2.5 },
          { type: BARRIER_PHASES.RED, duration: 3.5 },
        ],
        label: 'SLUICE GATE A1',
      },
    ],
    floodgates: [
      {
        id: 'fg-1',
        x: 680,
        y: 265,
        width: 54,
        height: 82,
        baseY: 265,
        ampY: 95,
        speed: 0.9,
        phaseOffset: 0,
        label: 'SILTED LOCK #1',
      },
    ],
    joltConfig: {
      minInterval: 4.5,
      maxInterval: 7.0,
      minMagnitude: 5.5,
      maxMagnitude: 10.5,
      telegraphDuration: 1.5,
    },
    tutorials: [
      {
        id: 'tut-1',
        timeStart: 0,
        timeEnd: 8,
        text: 'Rotate the gyroscope (A/D or Left/Right) to counter platform tilt.',
      },
      {
        id: 'tut-2',
        timeStart: 8,
        timeEnd: 16,
        text: 'Use W/S (Up/Down) to boost stabilization force during hydraulic jolts.',
      },
      {
        id: 'tut-3',
        timeStart: 16,
        timeEnd: 26,
        text: 'Click/Drag with Mouse to pilot through CYAN barriers and avoid Silted Locks.',
      },
      {
        id: 'tut-4',
        timeStart: 26,
        timeEnd: 75,
        text: 'Hold platform stability above 55% until the stabilization gauge reaches 100%!',
      },
    ],
  },
  {
    id: 2,
    code: 'LVL-02',
    name: 'Braided Delta Challenge',
    difficulty: 'Medium',
    description:
      'Stabilize two independent platforms across split aqueduct lanes while managing stronger jolts, rapidly shifting barriers, and silted floodgate locks.',
    missionDuration: 95,
    requiredHoldDuration: 36,
    canals: [
      {
        id: 'upper-canal',
        y: 225,
        height: 185,
        flowSpeed: 95,
        label: 'NORTH DELTA LANE',
      },
      {
        id: 'lower-canal',
        y: 495,
        height: 185,
        flowSpeed: 105,
        label: 'SOUTH DELTA LANE',
      },
    ],
    platforms: [
      {
        id: 'alpha',
        name: 'NORTH PLATFORM',
        x: 960,
        y: 225,
        width: 215,
        height: 70,
        lane: 'upper',
        initialTilt: -8,
        initialStability: 84,
        damping: 0.88,
      },
      {
        id: 'beta',
        name: 'SOUTH PLATFORM',
        x: 960,
        y: 495,
        width: 215,
        height: 70,
        lane: 'lower',
        initialTilt: 9,
        initialStability: 84,
        damping: 0.88,
      },
    ],
    barriers: [
      {
        id: 'b2-north',
        x: 470,
        y: 138,
        width: 26,
        height: 174,
        phaseIndex: 0,
        phases: [
          { type: BARRIER_PHASES.CYAN, duration: 4.0 },
          { type: BARRIER_PHASES.AMBER, duration: 2.0 },
          { type: BARRIER_PHASES.RED, duration: 3.2 },
        ],
        label: 'NORTH GATE',
      },
      {
        id: 'b2-south',
        x: 470,
        y: 408,
        width: 26,
        height: 174,
        phaseIndex: 2,
        phases: [
          { type: BARRIER_PHASES.CYAN, duration: 4.0 },
          { type: BARRIER_PHASES.AMBER, duration: 2.0 },
          { type: BARRIER_PHASES.RED, duration: 3.2 },
        ],
        label: 'SOUTH GATE',
      },
      {
        id: 'b2-confluent',
        x: 690,
        y: 280,
        width: 26,
        height: 160,
        phaseIndex: 1,
        phases: [
          { type: BARRIER_PHASES.CYAN, duration: 3.5 },
          { type: BARRIER_PHASES.AMBER, duration: 1.8 },
          { type: BARRIER_PHASES.RED, duration: 3.0 },
        ],
        label: 'CONFLUENT LOCK',
      },
    ],
    floodgates: [
      {
        id: 'fg-2a',
        x: 600,
        y: 215,
        width: 52,
        height: 72,
        baseY: 215,
        ampY: 58,
        speed: 1.35,
        phaseOffset: 0,
        label: 'SILTED LOCK N1',
      },
      {
        id: 'fg-2b',
        x: 760,
        y: 485,
        width: 52,
        height: 72,
        baseY: 485,
        ampY: 58,
        speed: 1.45,
        phaseOffset: 2.1,
        label: 'SILTED LOCK S2',
      },
    ],
    joltConfig: {
      minInterval: 3.4,
      maxInterval: 5.4,
      minMagnitude: 8.5,
      maxMagnitude: 15.0,
      telegraphDuration: 1.25,
    },
    tutorials: [
      {
        id: 'tut-l2-1',
        timeStart: 0,
        timeEnd: 10,
        text: 'Split Lanes Active! Move with Mouse (or press 1/2/Tab) to balance North & South platforms.',
      },
      {
        id: 'tut-l2-2',
        timeStart: 10,
        timeEnd: 22,
        text: 'Watch Barrier Phase timers! Pass during CYAN for energy bonus; avoid RED danger gates.',
      },
      {
        id: 'tut-l2-3',
        timeStart: 22,
        timeEnd: 95,
        text: 'Both platforms must stay in the Safe Zone (>=55% stability) to advance the dual lock timer!',
      },
    ],
  },
];

export function getLevelById(levelId) {
  return LEVELS.find((l) => l.id === Number(levelId)) || LEVELS[0];
}
