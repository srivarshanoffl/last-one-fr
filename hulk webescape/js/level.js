(function (global) {
  "use strict";

  const GROUND_Y = 590;
  const WORLD_WIDTH = 3950;

  const BANNER_FRAMES = {
    IDLE: 0,
    WALK_A: 1,
    WALK_PASS: 2,
    WALK_B: 3,
    CROUCH: 4,
    TRANSFORM_1: 5,
    TRANSFORM_2: 6,
    RUN: 7
  };

  const HULK_FRAMES = {
    IDLE: 0,
    WALK_1: 1,
    WALK_2: 2,
    WALK_3: 3,
    WALK_4: 4,
    WALK_5: 5,
    WALK_6: 6,
    WINDUP_COIL: 7,
    WINDUP_PEAK: 8,
    THROW_SNAP: 9,
    THROW_FOLLOW: 10,
    ROAR: 11
  };

  function createLevelData() {
    return {
      groundY: GROUND_Y,
      worldWidth: WORLD_WIDTH,
      spawnX: 170,

      // 5 Ward Lamps with HORIZONTAL-ONLY moving crystal targets!
      // Lamps 3-5 also feature rotating arcane shield shutters
      lamps: [
        {
          id: 1,
          x: 720,
          height: 345,
          broken: false,
          angle: -0.35,
          baseAngle: -0.35,
          sweepAmp: 0.64,
          sweepSpeed: 1.25,
          phase: 0.2,
          orbitAmpX: 46,
          orbitAmpY: 0,
          orbitSpeedX: 1.65,
          orbitSpeedY: 0,
          orbitPhase: 0.3,
          targetX: 720,
          targetY: 271,
          hasShutter: false,
          shutterPhase: 0,
          shutterSpeed: 0,
          shielded: false,
          alertLock: 0
        },
        {
          id: 2,
          x: 1220,
          height: 375,
          broken: false,
          angle: 0.2,
          baseAngle: 0.0,
          sweepAmp: 0.7,
          sweepSpeed: 1.4,
          phase: 1.8,
          orbitAmpX: 56,
          orbitAmpY: 0,
          orbitSpeedX: 1.9,
          orbitSpeedY: 0,
          orbitPhase: 1.5,
          targetX: 1220,
          targetY: 241,
          hasShutter: false,
          shutterPhase: 0,
          shutterSpeed: 0,
          shielded: false,
          alertLock: 0
        },
        {
          id: 3,
          x: 1720,
          height: 355,
          broken: false,
          angle: -0.15,
          baseAngle: 0.0,
          sweepAmp: 0.72,
          sweepSpeed: 1.48,
          phase: 3.4,
          orbitAmpX: 64,
          orbitAmpY: 0,
          orbitSpeedX: 2.1,
          orbitSpeedY: 0,
          orbitPhase: 2.7,
          targetX: 1720,
          targetY: 261,
          hasShutter: true,
          shutterPhase: 0.4,
          shutterSpeed: 1.45,
          shielded: false,
          alertLock: 0
        },
        {
          id: 4,
          x: 2680,
          height: 385,
          broken: false,
          angle: 0.15,
          baseAngle: 0.0,
          sweepAmp: 0.74,
          sweepSpeed: 1.52,
          phase: 1.1,
          orbitAmpX: 70,
          orbitAmpY: 0,
          orbitSpeedX: 2.25,
          orbitSpeedY: 0,
          orbitPhase: 0.9,
          targetX: 2680,
          targetY: 231,
          hasShutter: true,
          shutterPhase: 2.0,
          shutterSpeed: 1.65,
          shielded: false,
          alertLock: 0
        },
        {
          id: 5,
          x: 3200,
          height: 365,
          broken: false,
          angle: -0.25,
          baseAngle: 0.0,
          sweepAmp: 0.76,
          sweepSpeed: 1.58,
          phase: 4.5,
          orbitAmpX: 76,
          orbitAmpY: 0,
          orbitSpeedX: 2.4,
          orbitSpeedY: 0,
          orbitPhase: 3.8,
          targetX: 3200,
          targetY: 251,
          hasShutter: true,
          shutterPhase: 3.7,
          shutterSpeed: 1.85,
          shielded: false,
          alertLock: 0
        }
      ],

      // Shadow alcoves for Banner crouch-stealth & safe earlier checkpoints
      alcoves: [
        { id: 0, x: 170 },
        { id: 1, x: 470 },
        { id: 2, x: 970 },
        { id: 3, x: 1470 },
        { id: 4, x: 1960 },
        { id: 5, x: 2440 },
        { id: 6, x: 2940 },
        { id: 7, x: 3440 }
      ],

      // Mid-Game Sentinel Tower & Energy Barrier (Bruce Banner solves CODEBYPASS)
      tower: {
        x: 2150,
        interactRange: 115,
        barrierX: 2225,
        height: 345,
        triggered: false,
        fixed: false
      },

      // Doom's Fortress Gate at the end (Bruce Banner unlocks & calibrates Core)
      gate: {
        x: 3700,
        interactRange: 135,
        height: 380,
        coreInserted: false,
        openProgress: 0
      }
    };
  }

  global.SilentGamma = global.SilentGamma || {};
  global.SilentGamma.Level = {
    GROUND_Y,
    WORLD_WIDTH,
    BANNER_FRAMES,
    HULK_FRAMES,
    createLevelData
  };
})(window);
