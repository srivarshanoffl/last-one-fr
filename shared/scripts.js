/* Central script configuration for all 10 missions in Marvel: The Multiverse Crisis.
 * Structured around the 4-Phase Adventure:
 *   Phase 1 (Discovery):           01 Spider-Man -> 02 Shang-Chi -> 03 Loki
 *   Phase 2 (Preparation):         04 Thor -> 05 Captain America -> 06 Ant-Man
 *   Phase 3 (Infiltration):        07 Black Widow -> 08 Doctor Strange -> 09 Hulk
 *   Phase 4 (Final Confrontation): 10 Doctor Doom
 */
window.BRIEFING_SCRIPTS = {
  "spiderman": {
    missionNumber: "01",
    hero: "SPIDER-MAN · PHASE 1: DISCOVERY",
    panels: [
      {
        pose: "explain",
        badge: "PHASE 1 · DISCOVERY",
        sfx: "THWIP!",
        caption: "MANHATTAN SKYLINE · MULTIVERSE DISTURBANCE",
        heading: "The Chase Begins Over New York",
        dialogue: "Welcome, True Believer! A sudden multiverse disturbance just rattled Manhattan, and a Golden Cyber-Falcon has bolted across the skyline. Catch it before it vanishes over the Hudson River to uncover our very first clue!"
      },
      {
        pose: "warn",
        badge: "CONTROLS · WEB CHASE",
        sfx: "SWING!",
        caption: "WEB-SWINGING PHYSICS & AIR STEER",
        heading: "Latch, Release & Build Momentum",
        dialogue: "Press SPACE or CLICK near rooftop web anchors to shoot a line and swing. Release at the peak of your arc for a massive momentum boost, and use A / D or ← / → to steer mid-air!"
      },
      {
        pose: "dramatic",
        badge: "PRO TIP · DIAGNOSTICS",
        sfx: "FAULT!",
        caption: "WATCH YOUR WEB-SHOOTER HARDWARE",
        heading: "Stay Sharp If Your Gear Glitches",
        dialogue: "Keep an eye on your Target Range meter and Web-Shooter status. If a hardware fault interrupts your swing, hit E immediately to open Diagnostics, patch the glitch, and stay on that bird's tail!"
      },
      {
        pose: "ready",
        badge: "MISSION 01 READY",
        sfx: "EXCELSIOR!",
        caption: "STAGE 01 OF 10 · PHASE 1: DISCOVERY",
        heading: "Suit Up & Swing Out!",
        dialogue: "Every epic ten-stage adventure starts with a single leap. Hit Start Mission and bring home that first clue!"
      }
    ],
    bugIntro: {
      pose: "warn",
      sfx: "GLITCH!",
      caption: "SYSTEM MALFUNCTION · WEB-TRACKER",
      heading: "Spider-Tracer Signal Scrambled!",
      dialogue: "You caught the Golden Cyber-Falcon—but its multiverse pulse just scrambled your web-tracker code! Fix the anchor targeting bug so we can extract the first clue and trace the signal to Shang-Chi."
    },
    completion: {
      pose: "ready",
      sfx: "CLUE FOUND!",
      caption: "MISSION 01 COMPLETE · DISCOVERY",
      heading: "First Multiverse Clue Recovered!",
      dialogue: "Web-tracker restored! You recovered the first clue about the multiverse disturbance—an unusual energy signature leading straight to Shang-Chi at Ta Lo Sanctum."
    }
  },

  "sangchi": {
    missionNumber: "02",
    hero: "SHANG-CHI · PHASE 1: DISCOVERY",
    panels: [
      {
        pose: "dramatic",
        badge: "PHASE 1 · DISCOVERY",
        sfx: "RING!",
        caption: "TA LO SANCTUM · UNUSUAL ENERGY SIGNATURE",
        heading: "An Energy Trail Connected to Doom",
        dialogue: "That clue from New York pointed us straight to Ta Lo! An unusual energy signature connected to Doctor Doom is interfering with the Ten Rings—and only perfect harmony can decode it."
      },
      {
        pose: "explain",
        badge: "CONTROLS · TEN RINGS",
        sfx: "ECHO!",
        caption: "6-STEP CHI RESONANCE TRIAL",
        heading: "Watch the Golden Lanterns, Then Echo",
        dialogue: "Observe the 6-step golden lantern surge across Left, Middle, and Right. Then repeat the exact sequence using keys 1, 2, and 3 (or click the buttons—hit R anytime to reset)."
      },
      {
        pose: "warn",
        badge: "PRO TIP · WARD BREAKER",
        sfx: "INSPECT!",
        caption: "ANCIENT MAGICAL LIGHT BULB DEFECT",
        heading: "Unlock Full Power via Diagnostics",
        dialogue: "Once the rings align, you'll face the Magical Light Bulb ward! Open your browser DevTools (F12 / Inspect) to fix the broken CSS keyframe—or use the Test Bypass if needed—to shatter the ward."
      },
      {
        pose: "ready",
        badge: "MISSION 02 READY",
        sfx: "FOCUS!",
        caption: "STAGE 02 OF 10 · PHASE 1: DISCOVERY",
        heading: "Harmonize the Ten Rings!",
        dialogue: "Steady your mind, trust your memory, and trace Doom's signature. Start Mission when you're ready!"
      }
    ],
    bugIntro: {
      pose: "warn",
      sfx: "SURGE!",
      caption: "SYSTEM MALFUNCTION · TEN RINGS RESONANCE",
      heading: "Doom's Signal Desynced the Rings!",
      dialogue: "The Ten Rings picked up Doctor Doom's energy signature—but the interference broke our resonance verifier! Fix the sequence loop bug so the rings can lock onto the source."
    },
    completion: {
      pose: "ready",
      sfx: "DECODED!",
      caption: "MISSION 02 COMPLETE · DISCOVERY",
      heading: "Doom's Energy Signature Confirmed!",
      dialogue: "Harmony restored! The Ten Rings confirmed Doctor Doom is behind the energy signature—and the trail points directly to Loki's Temporal Vault."
    }
  },

  "Loki-Game": {
    missionNumber: "03",
    hero: "LOKI · PHASE 1: DISCOVERY",
    panels: [
      {
        pose: "dramatic",
        badge: "PHASE 1 · DISCOVERY",
        sfx: "ZAP!",
        caption: "TEMPORAL VAULT · TIMELINE MANIPULATION",
        heading: "Someone Is Bending Multiple Timelines",
        dialogue: "Even the God of Mischief didn't see this coming! Doom isn't just crossing dimensions—he's manipulating multiple timelines. Crack the Temporal Vault's optical grid to expose the truth!"
      },
      {
        pose: "explain",
        badge: "CONTROLS · OPTICAL GRID",
        sfx: "CLICK!",
        caption: "SPLIT BEAM & DUAL RELAYS",
        heading: "Rotate Mirrors to Power Both Relays",
        dialogue: "Click any mirror tile to rotate it 90° (press R to re-align all mirrors). Route the laser beam from the Emitter through the Prism so it reaches BOTH Relay α and Relay β simultaneously!"
      },
      {
        pose: "warn",
        badge: "PRO TIP · DECOY MIRRORS",
        sfx: "STRIKE!",
        caption: "VAULT INTEGRITY · 3 STRIKES MAX",
        heading: "Avoid the Red Decoy Mirrors!",
        dialogue: "Watch out for red decoy mirrors marked with '!'—bouncing the beam into them drains your 3-cell Vault Integrity! And if TVA Diagnostics interrupts, patch the anomaly to claim the Tesseract."
      },
      {
        pose: "ready",
        badge: "MISSION 03 READY",
        sfx: "GLEAM!",
        caption: "STAGE 03 OF 10 · FINALE OF PHASE 1",
        heading: "Outsmart the Temporal Lock!",
        dialogue: "Complete Phase 1 of our adventure right here—bend the light, unlock the vault, and uncover Doom's grand plan!"
      }
    ],
    bugIntro: {
      pose: "warn",
      sfx: "DESYNC!",
      caption: "SYSTEM MALFUNCTION · TEMPORAL ROUTER",
      heading: "Mirror Alignment Matrix Overloaded!",
      dialogue: "You routed the split beam, but timeline interference jammed the mirror rotation matrix! Fix the degree wrap-around bug to stabilize the Tesseract logs."
    },
    completion: {
      pose: "ready",
      sfx: "PHASE 1 CLEAR!",
      caption: "MISSION 03 COMPLETE · PHASE 1 FINALE",
      heading: "Timeline Manipulation Exposed!",
      dialogue: "Loki's vault logs prove Doctor Doom is manipulating multiple timelines! With Discovery complete, we move to Phase 2: Preparation—starting with Thor on the Asgardian Front.",
      phaseTransition: "PHASE 1 COMPLETE → ENTERING PHASE 2: PREPARATION"
    }
  },

  "thor": {
    missionNumber: "04",
    hero: "THOR · PHASE 2: PREPARATION",
    panels: [
      {
        pose: "explain",
        badge: "PHASE 2 · PREPARATION",
        sfx: "BOOM!",
        caption: "ASGARDIAN FRONT · DIMENSIONAL COORDINATE",
        heading: "Rescue Citizens & Claim the Coordinate",
        dialogue: "Phase 2 begins! Traitors have ambushed the realm, using Asgardian civilians as human shields while guarding a critical dimensional coordinate. Worse yet—Mjölnir's power is locked behind a Bifrost ward bug!"
      },
      {
        pose: "warn",
        badge: "CONTROLS · BIFROST DEBUG",
        sfx: "THUNDER!",
        caption: "STEP 1: RESTORE THE BIFROST WARD",
        heading: "Debug First, Then Unleash Mjölnir",
        dialogue: "You cannot strike while civilians are in the line of fire! Inspect the Bifrost Terminal (or run the diagnostic fix) to trigger Celestial Thunder—evacuating the innocent safely out of harm's way."
      },
      {
        pose: "dramatic",
        badge: "PRO TIP · MJÖLNIR STRIKE",
        sfx: "CRACK!",
        caption: "STEP 2: PURGE THE TRAITORS",
        heading: "Aim True With Lightning & Hammer",
        dialogue: "Once the citizens are safe and the traitors are exposed, wield Mjölnir with your mouse/controls to smash every last invader and secure the dimensional coordinate!"
      },
      {
        pose: "ready",
        badge: "MISSION 04 READY",
        sfx: "WORTHY!",
        caption: "STAGE 04 OF 10 · PHASE 2: PREPARATION",
        heading: "Summon the Storm!",
        dialogue: "Save the people first, then bring down the thunder. Hit Start Mission and defend the realm!"
      }
    ],
    bugIntro: {
      pose: "warn",
      sfx: "LOCKED!",
      caption: "SYSTEM MALFUNCTION · BIFROST WARD",
      heading: "Mjölnir Safety Interlock Corrupted!",
      dialogue: "The traitors are defeated, but Doom's ward virus corrupted the Bifrost targeting interlock! Fix the civilian-safety guard so we can safely extract the dimensional coordinate."
    },
    completion: {
      pose: "ready",
      sfx: "COORDINATE!",
      caption: "MISSION 04 COMPLETE · PREPARATION",
      heading: "Citizens Rescued & Coordinate Secured!",
      dialogue: "All Asgardian citizens are safe and the dimensional coordinate is ours! Next, Captain America must protect an intelligence officer carrying classified intel."
    }
  },

  "captain-america-safe-passage": {
    missionNumber: "05",
    hero: "CAPTAIN AMERICA · PHASE 2: PREPARATION",
    panels: [
      {
        pose: "sneak",
        badge: "PHASE 2 · PREPARATION",
        sfx: "INTEL!",
        caption: "EVACUATION ROUTE · CLASSIFIED CARGO",
        heading: "Protect the Intelligence Officer",
        dialogue: "Keep your eyes peeled! An intelligence officer carrying classified intel on Doom's operations is moving through a hostile New York evacuation corridor. They don't have powers—they have you!"
      },
      {
        pose: "explain",
        badge: "CONTROLS · SHIELD DEFENSE",
        sfx: "CLANG!",
        caption: "MOVE CAP & INTERCEPT HAZARDS",
        heading: "Put the Shield Between Threat & Target",
        dialogue: "Move Captain America left and right with A / D (or the on-screen arrows), and DRAG his vibranium shield directly onto the incoming threat trajectory to block debris before impact."
      },
      {
        pose: "warn",
        badge: "PRO TIP · STAY ALERT",
        sfx: "GLITCH!",
        caption: "READ THE WARNING ARROWS",
        heading: "Watch Trajectory Cues & Route Glitches",
        dialogue: "Always watch the incoming warning markers and stay positioned between the hazard and the group. If a field system glitch interrupts the route, clear it fast and keep the escort moving!"
      },
      {
        pose: "ready",
        badge: "MISSION 05 READY",
        sfx: "SHIELD!",
        caption: "STAGE 05 OF 10 · PHASE 2: PREPARATION",
        heading: "Hold the Line, Soldier!",
        dialogue: "Not a single threat gets through on your watch. Hit Start Mission and lead them to safety!"
      }
    ],
    bugIntro: {
      pose: "warn",
      sfx: "STATIC!",
      caption: "SYSTEM MALFUNCTION · SHIELD INTERCEPT",
      heading: "Tactical Intercept Formula Corrupted!",
      dialogue: "You held the evacuation route, but field interference scrambled the shield's trajectory intercept code! Fix the distance check to secure the officer's encrypted drive."
    },
    completion: {
      pose: "ready",
      sfx: "INTEL SAFE!",
      caption: "MISSION 05 COMPLETE · PREPARATION",
      heading: "Intelligence Officer Protected!",
      dialogue: "Classified intelligence secured! With the officer safe, Ant-Man must shrink into the Quantum Labyrinth to retrieve Doom's exact location."
    }
  },

  "antman": {
    missionNumber: "06",
    hero: "ANT-MAN · PHASE 2: PREPARATION",
    panels: [
      {
        pose: "dramatic",
        badge: "PHASE 2 · PREPARATION",
        sfx: "SHRNK!",
        caption: "QUANTUM LABYRINTH · DOOM'S LOCATION",
        heading: "Retrieve the Hidden Quantum Device",
        dialogue: "Time to think small—sub-atomic small! Hidden deep inside a 2.5D quantum conduit maze is a device containing Doom's exact fortress coordinates. Shrink down and bring it back!"
      },
      {
        pose: "explain",
        badge: "CONTROLS · NANO-MAZE",
        sfx: "ZIP!",
        caption: "NAVIGATE THE 2.5D CONDUIT MAZE",
        heading: "Steer Through Tight Junctions",
        dialogue: "Use W A S D, the Arrow Keys, or the on-screen Virtual D-Pad to guide Ant-Man through the maze corridors, and hit SPACEBAR when prompted to engage conduit currents."
      },
      {
        pose: "warn",
        badge: "PRO TIP · DIAGNOSTICS",
        sfx: "BZZT!",
        caption: "CHECK COORDINATES & CLEAR PROTOCOLS",
        heading: "Follow Telemetry to the Exit",
        dialogue: "Keep an eye on your Junction Coordinate readout and status banner so you don't double back. Clear the nano-diagnostic protocol at the end to lock in Doom's location!"
      },
      {
        pose: "ready",
        badge: "MISSION 06 READY",
        sfx: "PYM!",
        caption: "STAGE 06 OF 10 · FINALE OF PHASE 2",
        heading: "Go Sub-Atomic!",
        dialogue: "Small hero, huge stakes—grab that quantum device and wrap up Phase 2 strong!"
      }
    ],
    bugIntro: {
      pose: "warn",
      sfx: "OVERLOAD!",
      caption: "SYSTEM MALFUNCTION · PYM REGULATOR",
      heading: "Quantum Shrink Regulator Inverted!",
      dialogue: "You reached the quantum device, but the Pym regulator is multiplying size instead of shrinking! Fix the scaling math so Ant-Man can escape with Doom's coordinates."
    },
    completion: {
      pose: "ready",
      sfx: "PHASE 2 CLEAR!",
      caption: "MISSION 06 COMPLETE · PHASE 2 FINALE",
      heading: "Doom's Location Retrieved!",
      dialogue: "Quantum device recovered—we know where Doom's network is hiding! Preparation is complete. Now Phase 3: Infiltration begins with Black Widow.",
      phaseTransition: "PHASE 2 COMPLETE → ENTERING PHASE 3: INFILTRATION"
    }
  },

  "black-widow-dead-frequency": {
    missionNumber: "07",
    hero: "BLACK WIDOW · PHASE 3: INFILTRATION",
    panels: [
      {
        pose: "sneak",
        badge: "PHASE 3 · INFILTRATION",
        sfx: "HUSH!",
        caption: "SECTOR 07 · CLASSIFIED PLANS",
        heading: "Infiltrate & Crack Doom's Secured Locker",
        dialogue: "Phase 3—Infiltration—starts now! We have Doom's location; next we need his playbook. Slip into Sector 07, crack the Dead Frequency locker, and steal his classified plans."
      },
      {
        pose: "explain",
        badge: "CONTROLS · FREQUENCY LOCKS",
        sfx: "TUNE!",
        caption: "3-DIGIT RELAY SYNCHRONIZATION",
        heading: "Dial In the Exact Signal Frequency",
        dialogue: "Use ← / → Arrow Keys, the frequency sliders, or the digit wheels to match each 3-digit lock code (000–999), then press ENTER or click RELEASE to unlock each relay."
      },
      {
        pose: "warn",
        badge: "PRO TIP · LINK LOSS",
        sfx: "ERR_07!",
        caption: "SILENT INTRUSION · NO ROOM FOR NOISE",
        heading: "Watch Signal Feedback & Bypass Desyncs",
        dialogue: "Listen to the relay feedback as you tune. If ERR_07 // SIGNAL DESYNC hits mid-breach, trigger the emergency Bypass quickly before the vault seals shut!"
      },
      {
        pose: "ready",
        badge: "MISSION 07 READY",
        sfx: "SILENT!",
        caption: "STAGE 07 OF 10 · PHASE 3: INFILTRATION",
        heading: "Crack the Vault & Extract!",
        dialogue: "Cool nerves, steady hands. Hit Start Mission and bring back Doom's classified plans!"
      }
    ],
    bugIntro: {
      pose: "warn",
      sfx: "CIPHER!",
      caption: "SYSTEM MALFUNCTION · DEAD FREQUENCY",
      heading: "Vault Cipher Decoder Sabotaged!",
      dialogue: "You synced the relays, but Doom's final locker cipher is subtracting the offset instead of adding and wrapping! Fix the frequency decoder to extract his classified plans."
    },
    completion: {
      pose: "ready",
      sfx: "PLANS STOLEN!",
      caption: "MISSION 07 COMPLETE · INFILTRATION",
      heading: "Doom's Classified Plans Extracted!",
      dialogue: "The classified plans are in our hands! They reveal the mystical components Doctor Strange needs to open the gateway to Doom's fortress."
    }
  },

  "strange": {
    missionNumber: "08",
    hero: "DOCTOR STRANGE · PHASE 3: INFILTRATION",
    panels: [
      {
        pose: "dramatic",
        badge: "PHASE 3 · INFILTRATION",
        sfx: "MYSTIC!",
        caption: "FRACTURED REALITY · THREE LOST RELICS",
        heading: "Collect the Mystical Gateway Components",
        dialogue: "To open the gateway to Doom's fortress, we need three primal relics: the Time Crystal, Eternity Gear, and Cosmic Core—all shattered across fractured moments in time!"
      },
      {
        pose: "explain",
        badge: "CONTROLS · EYE OF AGAMOTTO",
        sfx: "REWIND!",
        caption: "BEND, FREEZE & RECLAIM TIME",
        heading: "Reverse Time, Freeze, Then Click!",
        dialogue: "Hold Q to rewind time so broken relic pieces reconstruct. Hold E to fast-forward if you overshoot, release the key to FREEZE time, and CLICK the glowing mystical element to collect it."
      },
      {
        pose: "warn",
        badge: "PRO TIP · 0.2s WINDOW",
        sfx: "FLASH!",
        caption: "PRECISION TIMING · EXPOSURE WINDOW",
        heading: "Watch for the Brief 0.2s Glow",
        dialogue: "Each relic's magical core only flashes into view during a razor-thin 0.2-second Exposure Window! Watch the timeline bar closely—and clear the Bug Window if a temporal anomaly appears."
      },
      {
        pose: "ready",
        badge: "MISSION 08 READY",
        sfx: "PORTAL!",
        caption: "STAGE 08 OF 10 · PHASE 3: INFILTRATION",
        heading: "Open the Mystical Gateway!",
        dialogue: "Master the Eye of Agamotto and recover all three relics. Only one final breach stands between us and Doom!"
      }
    ],
    bugIntro: {
      pose: "warn",
      sfx: "FRACTURE!",
      caption: "SYSTEM MALFUNCTION · EYE OF AGAMOTTO",
      heading: "Temporal Exposure Window Broken!",
      dialogue: "You gathered the three relics, but a temporal fracture broke the Eye's exposure window check! Fix the range condition so the mystical gateway can lock open."
    },
    completion: {
      pose: "ready",
      sfx: "GATEWAY OPEN!",
      caption: "MISSION 08 COMPLETE · INFILTRATION",
      heading: "Mystical Components Aligned!",
      dialogue: "All three mystical components are united and the gateway is open! Now Hulk must smash through Doom's Latverian borderland security to reach the fortress."
    }
  },

  "hulk webescape": {
    missionNumber: "09",
    hero: "HULK · PHASE 3: INFILTRATION",
    panels: [
      {
        pose: "dramatic",
        badge: "PHASE 3 · FINAL BREACH",
        sfx: "SMASH!",
        caption: "LATVERIAN BORDERLANDS · DOOM'S FORTRESS",
        heading: "Break Through Doom's Security System",
        dialogue: "We've reached Doom's Latverian borderlands! Five magical Ward Lamps guard his fortress gate with sweeping scanner beams. Destroy the scanners, clear the path, and break inside!"
      },
      {
        pose: "explain",
        badge: "CONTROLS · HULK & BANNER",
        sfx: "TRANSFORM!",
        caption: "TWO FORMS · ONE INFILTRATION",
        heading: "Smash as Hulk, Hide & Hack as Banner",
        dialogue: "Move with A / D or ← / →, and press T to transform between Hulk and Bruce Banner. As Hulk, aim with your Mouse and Click (or E) to hurl stones at the 5 Ward Lamps—accounting for wind and rotating crystal shields!"
      },
      {
        pose: "warn",
        badge: "PRO TIP · 0.1s BEAM LOCK",
        sfx: "DANGER!",
        caption: "DOOM'S SCANNER BEAMS ARE LETHAL",
        heading: "Crouch-Hide as Banner—Don't Get Caught!",
        dialogue: "If a Ward Lamp beam locks onto you in the open for even 0.1 seconds, it's Game Over! Switch to Bruce Banner (T) and hold S to crouch-hide in cover, then hack the Sentinel Bug and Final Fortress Gate with E."
      },
      {
        pose: "ready",
        badge: "MISSION 09 READY",
        sfx: "ROAR!",
        caption: "STAGE 09 OF 10 · GATEWAY TO PHASE 4",
        heading: "Tear Down Doom's Defenses!",
        dialogue: "Break through the fortress gate right here to unlock Phase 4: The Final Confrontation with Doctor Doom. Smash away!"
      }
    ],
    bugIntro: {
      pose: "warn",
      sfx: "LOCKDOWN!",
      caption: "SYSTEM MALFUNCTION · FORTRESS GATE",
      heading: "Doom's Fortress Gate Controller Rigged!",
      dialogue: "The Ward Lamps are shattered, but Doom's gate controller has an inverted security check! Fix the breach condition so Banner can open the inner keep."
    },
    completion: {
      pose: "ready",
      sfx: "BREACHED!",
      caption: "MISSION 09 COMPLETE · PHASE 3 FINALE",
      heading: "Fortress Security Breached!",
      dialogue: "You broke through Doom's security system! All nine missions are complete—step into Phase 4: The Final Confrontation with Doctor Doom!",
      phaseTransition: "PHASE 3 COMPLETE → ENTERING PHASE 4: FINAL CONFRONTATION"
    }
  },

  "doom": {
    missionNumber: "10",
    hero: "DOCTOR DOOM · PHASE 4: FINAL CONFRONTATION",
    panels: [
      {
        pose: "dramatic",
        badge: "PHASE 4 · FINAL CONFRONTATION",
        sfx: "DOOM!",
        caption: "DOOM'S INNER KEEP · DOOMSDAY CORE",
        heading: "Face Doctor Doom's Ultimate Plan",
        dialogue: "This is it—the climax of the entire adventure! Doctor Doom has wired all fractured timelines into his Doomsday Control Matrix. If it reaches critical surge, the entire multiverse collapses!"
      },
      {
        pose: "warn",
        badge: "CONTROLS · DOOMSDAY PUZZLE",
        sfx: "ALIGN!",
        caption: "STABILIZE THE 4 MULTIVERSE CONDUITS",
        heading: "Balance Every Conduit Against Doom's Surge",
        dialogue: "Use the four Multiverse Conduit controls (Discovery, Preparation, Infiltration, Containment) to tune every frequency into the emerald target zone before Doom's Instability Meter hits 100%!"
      },
      {
        pose: "ready",
        badge: "FINAL MISSION READY",
        sfx: "EXCELSIOR!",
        caption: "STAGE 10 OF 10 · SAVE THE MULTIVERSE",
        heading: "End Doom's Reign!",
        dialogue: "Every hero's mission led to this moment. Stabilize the Doomsday Core, defeat the final override bug, and save the multiverse!"
      }
    ],
    bugIntro: {
      pose: "dramatic",
      sfx: "OVERRIDE!",
      caption: "FINAL BOSS BUG · DOOMSDAY CONTROL MATRIX",
      heading: "Doom Triggered His Final Failsafe!",
      dialogue: "You stabilized the conduits, but Doctor Doom triggered a two-part failsafe inside `doomsday-core.js`! Fix BOTH bugs in the Doomsday Control Matrix to shut down his machine forever!"
    },
    completion: {
      pose: "ready",
      sfx: "SAVED!",
      caption: "MISSION 10 COMPLETE · MULTIVERSE SAVED",
      heading: "Doctor Doom Defeated — Multiverse Saved!",
      dialogue: "EXCELSIOR! You neutralized the Doomsday Control Matrix and stopped the destruction of the multiverse! All ten heroes' missions succeeded—the timelines are whole again!"
    }
  }
};
