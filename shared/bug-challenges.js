/* Interactive Bug Challenges for all 10 missions in Marvel: The Multiverse Crisis.
 * Each mission has a distinct, story-connected coding bug with real test-case validation.
 * No answers are revealed upfront and no bypasses are permitted.
 */
(() => {
  'use strict';

  function runUserFunction(code, fnName, testCases) {
    let userFn;
    try {
      const factory = new Function(code + `\nreturn typeof ${fnName} === 'function' ? ${fnName} : null;`);
      userFn = factory();
    } catch (err) {
      return {
        ok: false,
        message: `Syntax Error: ${err.message}`,
        passed: 0,
        total: testCases.length
      };
    }

    if (typeof userFn !== 'function') {
      return {
        ok: false,
        message: `Function \`${fnName}\` was not found. Keep the function signature intact.`,
        passed: 0,
        total: testCases.length
      };
    }

    let passed = 0;
    for (let i = 0; i < testCases.length; i++) {
      const tc = testCases[i];
      try {
        const actual = userFn(...tc.args);
        const match =
          typeof actual === 'number' && typeof tc.expected === 'number'
            ? Math.abs(actual - tc.expected) < 1e-9
            : JSON.stringify(actual) === JSON.stringify(tc.expected);
        if (!match) {
          return {
            ok: false,
            message: `Test ${i + 1} failed (${tc.label}): expected ${JSON.stringify(tc.expected)}, got ${JSON.stringify(actual)}.`,
            passed,
            total: testCases.length
          };
        }
        passed++;
      } catch (err) {
        return {
          ok: false,
          message: `Runtime Error on Test ${i + 1} (${tc.label}): ${err.message}`,
          passed,
          total: testCases.length
        };
      }
    }

    return {
      ok: true,
      message: `All ${testCases.length} diagnostic checks passed! System restored.`,
      passed,
      total: testCases.length
    };
  }

  window.BUG_CHALLENGES = {
    "spiderman": {
      fileName: "web-tracker.js",
      systemTitle: "SPIDER-TRACER ANCHOR TARGETING",
      accent: "#f43f5e",
      prompt: "The Golden Cyber-Falcon's signal is scrambling Spider-Man's web-shooter! `findNearestAnchor` is picking the FARTHEST rooftop anchor instead of the nearest one. Inspect the comparison and fix the bug.",
      hint: "Look closely at how `dist` is compared against `bestDist` inside the loop.",
      starterCode: `function findNearestAnchor(anchors, playerX) {
  let nearest = null;
  let bestDist = Infinity;

  for (let i = 0; i < anchors.length; i++) {
    const dist = Math.abs(anchors[i] - playerX);
    if (dist > bestDist) {
      bestDist = dist;
      nearest = anchors[i];
    }
  }

  return nearest;
}`,
      validate(code) {
        return runUserFunction(code, "findNearestAnchor", [
          { label: "anchors [100, 260, 500], player 240", args: [[100, 260, 500], 240], expected: 260 },
          { label: "anchors [40, 120, 300], player 50", args: [[40, 120, 300], 50], expected: 40 },
          { label: "single anchor [180], player 180", args: [[180], 180], expected: 180 }
        ]);
      }
    },

    "sangchi": {
      fileName: "ten-rings-resonance.js",
      systemTitle: "TEN RINGS HARMONY VERIFIER",
      accent: "#ec4899",
      prompt: "Doom's energy signature is desynchronizing the Ten Rings! `verifyRingSequence` returns `true` as soon as the FIRST lantern matches instead of verifying all steps. Fix the loop logic.",
      hint: "Should the function return `true` inside the loop, or return `false` on mismatch and `true` only after checking every step?",
      starterCode: `function verifyRingSequence(expected, actual) {
  if (expected.length !== actual.length) {
    return false;
  }

  for (let i = 0; i < expected.length; i++) {
    if (expected[i] === actual[i]) {
      return true;
    }
  }

  return false;
}`,
      validate(code) {
        return runUserFunction(code, "verifyRingSequence", [
          { label: "exact match", args: [[1, 2, 3, 1], [1, 2, 3, 1]], expected: true },
          { label: "first matches, rest differ", args: [[1, 2, 3, 1], [1, 3, 2, 2]], expected: false },
          { label: "last step differs", args: [[2, 1, 3], [2, 1, 2]], expected: false },
          { label: "length mismatch", args: [[1, 2], [1, 2, 3]], expected: false }
        ]);
      }
    },

    "Loki-Game": {
      fileName: "timeline-router.js",
      systemTitle: "TEMPORAL MIRROR ROTATION MATRIX",
      accent: "#eab308",
      prompt: "Timeline interference is breaking the Temporal Vault's laser mirrors! `rotateMirror90` adds 90 degrees without wrapping at 360°, causing alignment checks to fail. Fix the angle wrap-around.",
      hint: "Use the modulo operator (`%`) so 270 + 90 wraps cleanly back to 0.",
      starterCode: `function rotateMirror90(currentAngle) {
  const nextAngle = currentAngle + 90;
  return nextAngle;
}`,
      validate(code) {
        return runUserFunction(code, "rotateMirror90", [
          { label: "0° -> 90°", args: [0], expected: 90 },
          { label: "180° -> 270°", args: [180], expected: 270 },
          { label: "270° -> 0°", args: [270], expected: 0 },
          { label: "360° -> 90°", args: [360], expected: 90 }
        ]);
      }
    },

    "thor": {
      fileName: "bifrost-ward.js",
      systemTitle: "MJÖLNIR CIVILIAN-SAFETY INTERLOCK",
      accent: "#06b6d4",
      prompt: "The Bifrost Ward logic is corrupted! `canStrikeTarget` uses `||` instead of requiring BOTH conditions, risking Asgardian civilians when targeting traitors. Fix the safety guard.",
      hint: "Mjölnir should only strike when civilians are safe AND the target is a traitor.",
      starterCode: `function canStrikeTarget(civiliansSafe, targetIsTraitor) {
  return civiliansSafe || targetIsTraitor;
}`,
      validate(code) {
        return runUserFunction(code, "canStrikeTarget", [
          { label: "safe + traitor", args: [true, true], expected: true },
          { label: "unsafe + traitor", args: [false, true], expected: false },
          { label: "safe + civilian", args: [true, false], expected: false },
          { label: "unsafe + civilian", args: [false, false], expected: false }
        ]);
      }
    },

    "captain-america-safe-passage": {
      fileName: "shield-intercept.js",
      systemTitle: "VIBRANIUM SHIELD INTERCEPT CALCULATOR",
      accent: "#60a5fa",
      prompt: "Field interference corrupted Cap's shield intercept formula! `isShieldBlocking` adds `shieldX + threatX` instead of measuring the distance between them. Fix the intercept check.",
      hint: "Distance between `shieldX` and `threatX` is `Math.abs(shieldX - threatX)`.",
      starterCode: `function isShieldBlocking(shieldX, threatX, shieldRadius) {
  const distance = Math.abs(shieldX + threatX);
  return distance <= shieldRadius;
}`,
      validate(code) {
        return runUserFunction(code, "isShieldBlocking", [
          { label: "direct block (200 vs 210, r=25)", args: [200, 210, 25], expected: true },
          { label: "edge block (150 vs 175, r=25)", args: [150, 175, 25], expected: true },
          { label: "missed threat (100 vs 200, r=25)", args: [100, 200, 25], expected: false }
        ]);
      }
    },

    "antman": {
      fileName: "quantum-scale.js",
      systemTitle: "PYM PARTICLE SHRINK REGULATOR",
      accent: "#ef4444",
      prompt: "The Pym regulator is inverted! Instead of shrinking Ant-Man to escape with the quantum device, `shrinkHeight` is multiplying his height. Fix the scaling math and guard invalid factors.",
      hint: "Divide `meters` by `factor` (and return `null` if `factor <= 0`).",
      starterCode: `function shrinkHeight(meters, factor) {
  if (factor <= 0) {
    return null;
  }
  return meters * factor;
}`,
      validate(code) {
        return runUserFunction(code, "shrinkHeight", [
          { label: "1.8m / 100", args: [1.8, 100], expected: 0.018 },
          { label: "2.0m / 10", args: [2.0, 10], expected: 0.2 },
          { label: "zero factor guard", args: [1.8, 0], expected: null },
          { label: "negative factor guard", args: [1.8, -5], expected: null }
        ]);
      }
    },

    "black-widow-dead-frequency": {
      fileName: "cipher-lock.js",
      systemTitle: "DEAD FREQUENCY LOCKER DECODER",
      accent: "#f97316",
      prompt: "Doom's vault cipher shifts every 3-digit frequency by an offset, wrapping around 1000. `decodeFrequency` is subtracting instead of adding & wrapping. Fix the decoder.",
      hint: "Add `baseFreq + offset` and wrap with `% 1000`.",
      starterCode: `function decodeFrequency(baseFreq, offset) {
  return (baseFreq - offset) % 1000;
}`,
      validate(code) {
        return runUserFunction(code, "decodeFrequency", [
          { label: "420 + 135", args: [420, 135], expected: 555 },
          { label: "950 + 100 wraps to 50", args: [950, 100], expected: 50 },
          { label: "0 + 777", args: [0, 777], expected: 777 }
        ]);
      }
    },

    "strange": {
      fileName: "time-stone.js",
      systemTitle: "EYE OF AGAMOTTO EXPOSURE WINDOW",
      accent: "#8b5cf6",
      prompt: "Reality fractures are breaking the Eye of Agamotto's 0.2s Exposure Window! `inExposureWindow` uses `||` instead of `&&`, causing it to return `true` outside the window. Fix the range check.",
      hint: "`timeMs` must be `>= startMs` AND `<= endMs` at the same time.",
      starterCode: `function inExposureWindow(timeMs, startMs, endMs) {
  return timeMs >= startMs || timeMs <= endMs;
}`,
      validate(code) {
        return runUserFunction(code, "inExposureWindow", [
          { label: "inside window (1100 in 1000..1200)", args: [1100, 1000, 1200], expected: true },
          { label: "exact boundary (1000 in 1000..1200)", args: [1000, 1000, 1200], expected: true },
          { label: "before window (800 in 1000..1200)", args: [800, 1000, 1200], expected: false },
          { label: "after window (1500 in 1000..1200)", args: [1500, 1000, 1200], expected: false }
        ]);
      }
    },

    "hulk webescape": {
      fileName: "gamma-breach.js",
      systemTitle: "FORTRESS GATE BREACH CONTROLLER",
      accent: "#22c55e",
      prompt: "Doom's fortress gate controller is rigged! `canBreachGate` currently allows breaching even while Ward Lamps remain active OR while Banner is exposed to a scanner beam. Fix the breach condition.",
      hint: "The gate can only be breached when `lampsRemaining === 0` AND `isHidden === true`.",
      starterCode: `function canBreachGate(lampsRemaining, isHidden) {
  return lampsRemaining > 0 || !isHidden;
}`,
      validate(code) {
        return runUserFunction(code, "canBreachGate", [
          { label: "0 lamps + hidden", args: [0, true], expected: true },
          { label: "2 lamps + hidden", args: [2, true], expected: false },
          { label: "0 lamps + exposed", args: [0, false], expected: false },
          { label: "3 lamps + exposed", args: [3, false], expected: false }
        ]);
      }
    },

    "doom": {
      fileName: "doomsday-core.js",
      systemTitle: "DOOMSDAY CONTROL MATRIX · FINAL BOSS",
      accent: "#10d894",
      prompt: "FINAL BOSS CHALLENGE: Doctor Doom's Doomsday Core has TWO critical bugs! (1) The loop skips index 0, missing the first multiverse core, and (2) the authorization check fails to require `totalPower >= 100` AND `doomKey === 'LATVERIA_OVERRIDE'`. Fix both bugs to save the multiverse!",
      hint: "Start the loop at `i = 0`, and check `totalPower >= 100 && doomKey === 'LATVERIA_OVERRIDE'`.",
      starterCode: `function neutralizeDoomsday(cores, doomKey) {
  let totalPower = 0;

  for (let i = 1; i < cores.length; i++) {
    totalPower += cores[i];
  }

  if (totalPower < 100 || doomKey !== 'LATVERIA_OVERRIDE') {
    return true;
  }

  return false;
}`,
      validate(code) {
        return runUserFunction(code, "neutralizeDoomsday", [
          { label: "all 4 cores [30, 25, 25, 20] + valid key", args: [[30, 25, 25, 20], 'LATVERIA_OVERRIDE'], expected: true },
          { label: "first core needed [50, 20, 20, 10] + valid key", args: [[50, 20, 20, 10], 'LATVERIA_OVERRIDE'], expected: true },
          { label: "insufficient power [10, 20, 20, 10] + valid key", args: [[10, 20, 20, 10], 'LATVERIA_OVERRIDE'], expected: false },
          { label: "wrong override key", args: [[40, 40, 40], 'WRONG_KEY'], expected: false }
        ]);
      }
    }
  };
})();
