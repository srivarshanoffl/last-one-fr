/* Multiverse Crisis — Central Mission Order & Progress Persistence */
(() => {
  'use strict';

  const STORAGE_KEY = 'multiverse_crisis_progress_v1';

  const MISSIONS = [
    {
      index: 0,
      number: '01',
      key: 'spiderman',
      hero: 'Spider-Man',
      title: 'Web Chase',
      phase: 1,
      phaseName: 'Phase 1 · Discovery',
      path: 'spiderman/index.html',
      objective: 'Discover the first clue about the multiverse disturbance.',
      accent: '#f43f5e'
    },
    {
      index: 1,
      number: '02',
      key: 'sangchi',
      hero: 'Shang-Chi',
      title: 'Broken Harmony',
      phase: 1,
      phaseName: 'Phase 1 · Discovery',
      path: 'sangchi/index.html',
      objective: 'Discover an unusual energy signature connected to Doom.',
      accent: '#ec4899'
    },
    {
      index: 2,
      number: '03',
      key: 'Loki-Game',
      hero: 'Loki',
      title: 'The Stolen Tesseract',
      phase: 1,
      phaseName: 'Phase 1 · Discovery',
      path: 'Loki-Game/index.html',
      objective: 'Discover that someone is manipulating multiple timelines.',
      accent: '#eab308'
    },
    {
      index: 3,
      number: '04',
      key: 'thor',
      hero: 'Thor',
      title: 'Mjölnir Return',
      phase: 2,
      phaseName: 'Phase 2 · Preparation',
      path: 'thor/index.html',
      objective: 'Rescue citizens and recover an important dimensional coordinate.',
      accent: '#06b6d4'
    },
    {
      index: 4,
      number: '05',
      key: 'captain-america-safe-passage',
      hero: 'Captain America',
      title: 'Safe Passage',
      phase: 2,
      phaseName: 'Phase 2 · Preparation',
      path: 'captain-america-safe-passage/index.html',
      objective: 'Protect an intelligence officer carrying classified information.',
      accent: '#60a5fa'
    },
    {
      index: 5,
      number: '06',
      key: 'antman',
      hero: 'Ant-Man',
      title: 'Nano-Repair 2.5D',
      phase: 2,
      phaseName: 'Phase 2 · Preparation',
      path: 'antman/index.html',
      objective: "Retrieve a hidden quantum device containing Doom's location.",
      accent: '#ef4444'
    },
    {
      index: 6,
      number: '07',
      key: 'black-widow-dead-frequency',
      hero: 'Black Widow',
      title: 'Dead Frequency',
      phase: 3,
      phaseName: 'Phase 3 · Infiltration',
      path: 'black-widow-dead-frequency/index.html',
      objective: "Infiltrate a facility and steal Doom's classified plans.",
      accent: '#f97316'
    },
    {
      index: 7,
      number: '08',
      key: 'strange',
      hero: 'Doctor Strange',
      title: 'The Three Lost Relics',
      phase: 3,
      phaseName: 'Phase 3 · Infiltration',
      path: 'strange/index.html',
      objective: 'Collect three mystical components needed to open the gateway.',
      accent: '#8b5cf6'
    },
    {
      index: 8,
      number: '09',
      key: 'hulk webescape',
      hero: 'Hulk',
      title: 'Silent Gamma',
      phase: 3,
      phaseName: 'Phase 3 · Infiltration',
      path: 'hulk webescape/index.html',
      objective: "Break through Doom's security system to access his fortress.",
      accent: '#22c55e'
    },
    {
      index: 9,
      number: '10',
      key: 'doom',
      hero: 'Doctor Doom',
      title: 'Doomsday Control',
      phase: 4,
      phaseName: 'Phase 4 · Final Confrontation',
      path: 'doom/index.html',
      objective: 'Complete the final Doomsday control puzzle and stop the destruction of the multiverse.',
      accent: '#10d894'
    }
  ];

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { completed: [] };
      const parsed = JSON.parse(raw);
      return {
        completed: Array.isArray(parsed.completed) ? parsed.completed : []
      };
    } catch {
      return { completed: [] };
    }
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage errors in restricted environments
    }
  }

  function getMission(key) {
    return MISSIONS.find((m) => m.key === key) || null;
  }

  function getNextMission(key) {
    const m = getMission(key);
    if (!m || m.index + 1 >= MISSIONS.length) return null;
    return MISSIONS[m.index + 1];
  }

  function isCompleted(key) {
    return loadState().completed.includes(key);
  }

  function isUnlocked(key) {
    const m = getMission(key);
    if (!m) return false;
    if (m.index === 0) return true;
    const state = loadState();
    for (let i = 0; i < m.index; i++) {
      if (!state.completed.includes(MISSIONS[i].key)) {
        return false;
      }
    }
    return true;
  }

  function completeMission(key) {
    const m = getMission(key);
    if (!m) return;
    const state = loadState();
    if (!state.completed.includes(key)) {
      state.completed.push(key);
      saveState(state);
    }
  }

  function getCurrentMission() {
    const state = loadState();
    for (const m of MISSIONS) {
      if (!state.completed.includes(m.key)) {
        return m;
      }
    }
    return MISSIONS[MISSIONS.length - 1];
  }

  function resetProgress() {
    saveState({ completed: [] });
  }

  window.MULTIVERSE_PROGRESSION = {
    MISSIONS,
    getMission,
    getNextMission,
    isCompleted,
    isUnlocked,
    completeMission,
    getCurrentMission,
    resetProgress
  };
})();
