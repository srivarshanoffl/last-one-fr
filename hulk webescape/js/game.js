(function (global) {
  "use strict";

  const { Level, Assets, Renderer, UI } = global.SilentGamma;
  const { GROUND_Y, WORLD_WIDTH, BANNER_FRAMES, HULK_FRAMES, createLevelData } = Level;

  const VIEW_W = 1280;
  const VIEW_H = 720;
  const THROW_GRAVITY = 920;
  const WIND_ACCEL = -85; // Night valley headwind pushes stones slightly left in flight
  const DETECTION_FILL_RATE = 10.0; // 0.1 seconds inside beam triggers Game Over
  const DETECTION_DECAY_RATE = 0.78;

  class Game {
    constructor() {
      this.canvas = document.getElementById("gameCanvas");
      this.renderer = new Renderer(this.canvas, Assets);
      this.keys = {};
      this.mouseScreen = { x: 860, y: 310, active: false };
      this.aimOffsetAngle = -0.38;
      this.state = this.createInitialState();
      this.lastTs = 0;

      this.bindInputs();
      UI.setMode("title");
    }

    createInitialState() {
      const level = createLevelData();
      return {
        mode: "title", // title | playing | bug | respawn_flash | ending_anim | ending
        time: 0,
        elapsedPlayTime: 0,
        level,
        camera: { x: 0 },
        barrier: {
          locked: true
        },
        player: {
          x: level.spawnX,
          y: GROUND_Y,
          vx: 0,
          crouching: false,
          hidden: false,
          facing: 1,
          form: "hulk",
          animFrame: HULK_FRAMES.IDLE,
          animClock: 0,
          transformTimer: 0,
          throwCooldown: 0,
          throwWindup: 0,
          throwRelease: 0,
          pendingThrowVel: null
        },
        aim: {
          startX: level.spawnX + 18,
          startY: GROUND_Y - 122,
          x: level.spawnX + 340,
          y: GROUND_Y - 260,
          vel: { vx: 450, vy: -320 }
        },
        detection: 0,
        detectionsCount: 0,
        lampsBroken: 0,
        respawnTimer: 0,
        endingTimer: 0,
        hitStopTimer: 0,
        shakeTimer: 0,
        flashTimer: 0,
        zoomPulse: 0,
        lightningTimer: 0,
        nextLightning: 3.2,
        promptText: "",
        promptWarning: false,
        projectiles: [],
        shockwaves: [],
        blasts: [],
        particles: []
      };
    }

    bindInputs() {
      window.addEventListener("keydown", (e) => {
        const code = e.code;
        if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Space"].includes(code)) {
          e.preventDefault();
        }
        const wasDown = Boolean(this.keys[code]);
        this.keys[code] = true;
        if (!wasDown) this.onKeyPress(code);
      });

      window.addEventListener("keyup", (e) => {
        this.keys[e.code] = false;
      });

      window.addEventListener("blur", () => {
        this.keys = {};
      });

      this.canvas.addEventListener("mousemove", (e) => {
        const rect = this.canvas.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        this.mouseScreen.x = ((e.clientX - rect.left) / rect.width) * VIEW_W;
        this.mouseScreen.y = ((e.clientY - rect.top) / rect.height) * VIEW_H;
        this.mouseScreen.active = true;
      });

      this.canvas.addEventListener("mousedown", (e) => {
        if (e.button !== 0) return;
        if (this.state.mode !== "playing") return;
        if (this.state.player.form === "hulk") {
          this.triggerAimedThrow();
        }
      });

      UI.startBtn.addEventListener("click", () => this.startGame());
      UI.replayBtn.addEventListener("click", () => this.restartGame());
      UI.retryBtn.addEventListener("click", () => this.restartGame());
    }

    startGame() {
      this.state = this.createInitialState();
      this.state.mode = "playing";
      UI.hideBanner();
      UI.setMode("playing");
      UI.updateHUD(this.state);
    }

    restartGame() {
      this.startGame();
    }

    onKeyPress(code) {
      const st = this.state;

      if (st.mode === "title") {
        if (code === "Enter" || code === "Space") this.startGame();
        return;
      }

      if (st.mode === "ending" || st.mode === "gameover") {
        if (code === "Enter" || code === "Space") this.restartGame();
        return;
      }

      if (st.mode === "bug") {
        if ((code === "KeyE" || code === "Enter") && st.level.tower.fixed) {
          this.finishBugScene();
        }
        return;
      }

      if (st.mode !== "playing") return;

      if (code === "KeyT") {
        this.switchForm();
      } else if (code === "KeyE") {
        this.interactOrThrow();
      }
    }

    switchForm() {
      const st = this.state;
      const p = st.player;
      if (p.throwWindup > 0) return;

      p.form = p.form === "hulk" ? "banner" : "hulk";
      p.transformTimer = 0.42;
      p.crouching = false;
      p.hidden = false;
      st.flashTimer = 0.22;
      st.shakeTimer = 0.22;
      st.zoomPulse = 0.045;
      this.state.blasts.push({ x: p.x, y: GROUND_Y - 78, radius: 140, life: 0.32, maxLife: 0.32, flare: true, color: "rgba(130, 255, 185, ALPHA)" });
      this.spawnShockwave(p.x, GROUND_Y - 78, 18, 195, 0.45, "rgba(110, 255, 165, ALPHA)");
      this.spawnBurst(p.x, GROUND_Y - 78, 34, "rgba(110, 255, 165, ALPHA)", false, true);
      this.spawnSmoke(p.x, GROUND_Y - 24, 8, "rgba(85, 165, 120, ALPHA)");
    }

    interactOrThrow() {
      const st = this.state;
      const lv = st.level;
      const p = st.player;

      // Banner handles BOTH Mid-Game Bug and Final Fortress Gate!
      if (p.form === "banner") {
        if (!lv.tower.fixed && Math.abs(p.x - lv.tower.x) <= lv.tower.interactRange) {
          this.openBugScene();
          return;
        }
        if (Math.abs(p.x - lv.gate.x) <= lv.gate.interactRange && !lv.gate.coreInserted) {
          if (!lv.tower.fixed) {
            UI.showBanner("SOLVE THE SENTINEL BUG FIRST", true, 1800);
            return;
          }
          this.triggerGateFinale();
          return;
        }
        return;
      }

      // Hulk throws dynamically aimed stone!
      this.triggerAimedThrow();
    }

    triggerAimedThrow() {
      const st = this.state;
      const p = st.player;
      if (p.throwCooldown > 0 || p.throwWindup > 0) return;

      this.updateAim(0);
      p.facing = st.aim.x >= p.x ? 1 : -1;
      p.throwCooldown = 0.85;
      p.throwWindup = 0.22;
      p.pendingThrowVel = { ...st.aim.vel, startX: st.aim.startX, startY: st.aim.startY };
    }

    triggerGateFinale() {
      const st = this.state;
      const lv = st.level;
      lv.gate.coreInserted = true;
      st.mode = "ending_anim";
      st.endingTimer = 2.2;
      st.shakeTimer = 0.85;
      st.flashTimer = 0.3;
      st.zoomPulse = 0.07;
      this.state.blasts.push({ x: lv.gate.x - 95, y: GROUND_Y - 135, radius: 210, life: 0.65, maxLife: 0.65, flare: true, color: "rgba(145, 255, 195, ALPHA)" });
      this.spawnShockwave(lv.gate.x - 95, GROUND_Y - 135, 20, 290, 0.75, "rgba(130, 255, 185, ALPHA)");
      this.spawnBurst(lv.gate.x - 95, GROUND_Y - 135, 48, "rgba(110, 255, 165, ALPHA)", false, true);
      this.spawnSmoke(lv.gate.x - 95, GROUND_Y - 90, 12, "rgba(95, 175, 130, ALPHA)");
    }

    shatterLamp(lamp) {
      if (!lamp || lamp.broken) return;
      lamp.broken = true;
      this.state.lampsBroken += 1;
      this.state.hitStopTimer = 0.065;
      this.state.shakeTimer = 0.4;
      this.state.flashTimer = 0.2;
      this.state.zoomPulse = 0.055;

      const ty = lamp.targetY || (GROUND_Y - lamp.height + 26);
      const tx = lamp.targetX || lamp.x;
      this.spawnShockwave(tx, ty, 14, 260, 0.56, "rgba(180, 255, 215, ALPHA)");
      this.spawnShockwave(tx, ty, 28, 165, 0.38, "rgba(95, 248, 155, ALPHA)");
      this.state.blasts.push({ x: tx, y: ty, radius: 165, life: 0.4, maxLife: 0.4, flare: true, color: "rgba(155, 255, 200, ALPHA)" });
      this.spawnBurst(tx, ty, 52, "rgba(110, 255, 165, ALPHA)", true, true);
      this.spawnBurst(tx, ty, 28, "rgba(190, 200, 215, ALPHA)", true, false);
      this.spawnSmoke(tx, ty, 12, "rgba(110, 145, 135, ALPHA)");
      UI.showBanner(`WARD LAMP ${lamp.id} SHATTERED`, false, 1600);
      UI.updateHUD(this.state);
    }

    spawnSmoke(x, y, count, colorTemplate) {
      for (let i = 0; i < count; i++) {
        const life = 0.55 + Math.random() * 0.65;
        this.state.particles.push({
          x: x + (Math.random() - 0.5) * 34,
          y: y + (Math.random() - 0.5) * 24,
          vx: (Math.random() - 0.5) * 75,
          vy: -35 - Math.random() * 65,
          size: 16 + Math.random() * 22,
          life,
          maxLife: life,
          rot: 0,
          vrot: 0,
          smoke: true,
          shard: false,
          streak: false,
          color: colorTemplate
        });
      }
    }

    spawnShockwave(x, y, startR, endR, duration, color) {
      this.state.shockwaves.push({
        x, y, startR, endR, life: duration, maxLife: duration, color
      });
    }

    spawnBurst(x, y, count, colorTemplate, shards = false, streak = false) {
      for (let i = 0; i < count; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = streak ? 160 + Math.random() * 340 : 65 + Math.random() * 240;
        const life = 0.36 + Math.random() * 0.55;
        this.state.particles.push({
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 65,
          size: shards ? 4 + Math.random() * 6 : 3 + Math.random() * 5,
          life,
          maxLife: life,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 14,
          shard: shards,
          streak,
          color: colorTemplate
        });
      }
    }

    openBugScene() {
      const st = this.state;
      st.level.tower.triggered = true;
      st.mode = "bug";
      st.player.vx = 0;
      st.detection = 0;

      UI.openBugPanel(
        () => {
          st.barrier.locked = false;
          st.level.tower.fixed = true;
          st.shakeTimer = 0.28;
          st.flashTimer = 0.2;
          this.spawnShockwave(st.level.tower.barrierX, GROUND_Y - 140, 15, 220, 0.5, "rgba(120, 255, 185, ALPHA)");
          this.spawnBurst(st.level.tower.barrierX, GROUND_Y - 140, 32, "rgba(255, 185, 110, ALPHA)", true);
        },
        () => {
          this.finishBugScene();
        }
      );
      UI.updateHUD(st);
    }

    finishBugScene() {
      const st = this.state;
      if (!st.level.tower.fixed) return;
      st.mode = "playing";
      UI.setMode("playing");
      UI.showBanner("BARRIER SHATTERED — ADVANCE!", false, 3200);
      UI.updateHUD(st);
    }

    startLoop() {
      Assets.loadAll().catch(() => {}).finally(() => {
        this.lastTs = performance.now();
        const tick = (now) => {
          try {
            const dt = Math.min(0.05, Math.max(0.001, (now - this.lastTs) / 1000));
            this.lastTs = now;
            this.update(dt);
            this.renderer.render(this.state);
          } catch (err) {
            console.error("Silent Gamma loop error recovered:", err);
          }
          requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    }

    update(dt) {
      const st = this.state;
      st.time += dt;

      if (st.shakeTimer > 0) st.shakeTimer = Math.max(0, st.shakeTimer - dt);
      if (st.flashTimer > 0) st.flashTimer = Math.max(0, st.flashTimer - dt);
      if (st.zoomPulse > 0) st.zoomPulse = Math.max(0, st.zoomPulse - dt * 0.16);
      if (st.lightningTimer > 0) {
        st.lightningTimer = Math.max(0, st.lightningTimer - dt);
      } else {
        st.nextLightning -= dt;
        if (st.nextLightning <= 0) {
          st.lightningTimer = 0.32;
          st.nextLightning = 4.2 + Math.random() * 4.5;
        }
      }

      if (st.hitStopTimer > 0) {
        st.hitStopTimer = Math.max(0, st.hitStopTimer - dt);
        return;
      }

      if (st.mode === "title" || st.mode === "playing" || st.mode === "respawn_flash") {
        this.updateLamps(dt);
      }

      this.updateShockwaves(dt);
      this.updateParticles(dt);
      this.updateProjectiles(dt);

      if (st.mode === "title") {
        st.camera.x = 0;
        return;
      }

      if (st.mode === "respawn_flash") {
        st.respawnTimer -= dt;
        if (st.respawnTimer <= 0) {
          this.respawnAtEarlierAlcove();
          st.mode = "playing";
        }
        return;
      }

      if (st.mode === "ending_anim") {
        st.endingTimer -= dt;
        st.level.gate.openProgress = Math.min(1, st.level.gate.openProgress + dt * 0.65);
        if (Math.random() < 0.55) {
          this.spawnBurst(st.level.gate.x, GROUND_Y - 120, 2, "rgba(130, 255, 190, ALPHA)");
        }
        if (st.endingTimer <= 0) {
          st.mode = "ending";
          UI.showEnding(st.elapsedPlayTime, st.lampsBroken, st.detectionsCount);
        }
        return;
      }

      if (st.mode !== "playing") return;

      st.elapsedPlayTime += dt;
      this.updatePlayer(dt);
      this.updateAim(dt);
      this.updateStealth(dt);
      this.updateCamera(dt);
      this.updatePrompt();
      UI.updateHUD(st);
    }

    updateLamps(dt) {
      const st = this.state;
      const p = st.player;

      st.level.lamps.forEach((lamp) => {
        if (lamp.broken) return;
        const baseHeadY = GROUND_Y - lamp.height + 26;
        // Horizontal-only movement for each crystal target above the lamp spire!
        lamp.targetX = lamp.x + Math.sin(st.time * lamp.orbitSpeedX + lamp.orbitPhase) * lamp.orbitAmpX;
        lamp.targetY = baseHeadY;

        const originX = lamp.targetX;
        const originY = lamp.targetY;

        // Rotating arcane shield shutter on Lamps 3-5
        if (lamp.hasShutter) {
          lamp.shielded = Math.sin(st.time * lamp.shutterSpeed + lamp.shutterPhase) > 0.15;
        }

        // Sweep dynamically; if player is close & unhidden, subtly track toward player!
        const dist = Math.hypot(p.x - originX, (GROUND_Y - 60) - originY);
        const targetSweep = lamp.baseAngle + Math.sin(st.time * lamp.sweepSpeed + lamp.phase) * lamp.sweepAmp;

        if (!p.hidden && dist < 340 && st.mode === "playing") {
          const angleToPlayer = Math.atan2((GROUND_Y - 65) - originY, p.x - originX) - Math.PI * 0.5;
          const clamped = Math.max(-0.95, Math.min(0.95, angleToPlayer));
          const blend = targetSweep * 0.62 + clamped * 0.38;
          lamp.angle += (blend - lamp.angle) * Math.min(1, dt * 4.5);
        } else {
          lamp.angle += (targetSweep - lamp.angle) * Math.min(1, dt * 5);
        }
      });
    }

    updatePlayer(dt) {
      const st = this.state;
      const lv = st.level;
      const p = st.player;

      if (p.transformTimer > 0) p.transformTimer = Math.max(0, p.transformTimer - dt);
      if (p.throwCooldown > 0) p.throwCooldown = Math.max(0, p.throwCooldown - dt);
      if (p.throwRelease > 0) p.throwRelease = Math.max(0, p.throwRelease - dt);

      // 2-stage Windup (Coil -> Peak) -> launch stone cleanly on Release Snap!
      if (p.throwWindup > 0) {
        p.throwWindup -= dt;
        p.vx = 0;
        p.animFrame = p.throwWindup > 0.11 ? HULK_FRAMES.WINDUP_COIL : HULK_FRAMES.WINDUP_PEAK;
        if (p.throwWindup <= 0) {
          p.throwWindup = 0;
          p.throwRelease = 0.30;
          if (p.pendingThrowVel) {
            st.projectiles.push({
              x: p.pendingThrowVel.startX,
              y: p.pendingThrowVel.startY,
              vx: p.pendingThrowVel.vx,
              vy: p.pendingThrowVel.vy,
              rot: 0,
              trail: []
            });
            st.shakeTimer = Math.max(st.shakeTimer, 0.11);
            this.spawnShockwave(p.pendingThrowVel.startX, p.pendingThrowVel.startY, 8, 64, 0.24, "rgba(130, 255, 185, ALPHA)");
            this.spawnSmoke(p.pendingThrowVel.startX, p.pendingThrowVel.startY, 6, "rgba(130, 165, 150, ALPHA)");
            this.spawnBurst(p.x, GROUND_Y - 6, 8, "rgba(145, 155, 170, ALPHA)", true, false);
            p.pendingThrowVel = null;
          }
        }
        return;
      }

      const crouchHeld = Boolean(this.keys.KeyS || this.keys.ArrowDown);
      p.crouching = p.form === "banner" && crouchHeld;

      let dir = 0;
      if (this.keys.KeyA || this.keys.ArrowLeft) dir -= 1;
      if (this.keys.KeyD || this.keys.ArrowRight) dir += 1;

      const baseSpeed = p.form === "banner" ? 305 : 195;
      const speed = p.crouching ? baseSpeed * 0.45 : baseSpeed;
      p.vx = dir * speed;
      if (dir !== 0) p.facing = dir;

      let nextX = p.x + p.vx * dt;
      nextX = Math.max(70, Math.min(WORLD_WIDTH - 90, nextX));

      if (!lv.tower.fixed) {
        const stopX = lv.tower.barrierX - 42;
        if (nextX > stopX) {
          nextX = stopX;
          p.vx = 0;
        }
      }
      p.x = nextX;

      // Banner hides when crouching still (or in shadow alcoves)
      const nearAlcove = lv.alcoves.some((a) => Math.abs(p.x - a.x) <= 68);
      p.hidden = p.form === "banner" && Math.abs(p.vx) < 8 && (p.crouching || nearAlcove);

      // Animation frame selection
      if (p.transformTimer > 0) {
        if (p.form === "hulk") {
          p.animFrame = HULK_FRAMES.ROAR;
        } else {
          p.animFrame = p.transformTimer > 0.2 ? BANNER_FRAMES.TRANSFORM_2 : BANNER_FRAMES.TRANSFORM_1;
        }
      } else if (p.throwRelease > 0) {
        p.animFrame = p.throwRelease > 0.13 ? HULK_FRAMES.THROW_SNAP : HULK_FRAMES.THROW_FOLLOW;
      } else if (p.hidden || p.crouching) {
        p.animFrame = BANNER_FRAMES.CROUCH;
      } else if (Math.abs(p.vx) > 10) {
        const prevStep = Math.floor(p.animClock);
        p.animClock += dt * (p.form === "banner" ? 9.5 : 8.5);
        const curStep = Math.floor(p.animClock);
        if (p.form === "banner") {
          const seq = [BANNER_FRAMES.WALK_A, BANNER_FRAMES.WALK_PASS, BANNER_FRAMES.RUN, BANNER_FRAMES.WALK_PASS];
          p.animFrame = seq[curStep % 4];
        } else {
          const seq = [
            HULK_FRAMES.WALK_1,
            HULK_FRAMES.WALK_2,
            HULK_FRAMES.WALK_3,
            HULK_FRAMES.WALK_4,
            HULK_FRAMES.WALK_5,
            HULK_FRAMES.WALK_6
          ];
          p.animFrame = seq[curStep % 6];
          if (curStep !== prevStep && (curStep % 3 === 0)) {
            this.spawnSmoke(p.x - p.facing * 12, GROUND_Y - 4, 2, "rgba(115, 130, 145, ALPHA)");
          }
        }
      } else {
        p.animFrame = p.form === "hulk" ? HULK_FRAMES.IDLE : BANNER_FRAMES.IDLE;
      }
    }

    updateAim(dt) {
      const st = this.state;
      const p = st.player;
      if (p.form !== "hulk") return;

      // Keyboard fallback aim adjustment if mouse hasn't moved recently
      if (this.keys.KeyW || this.keys.ArrowUp) {
        this.aimOffsetAngle = Math.max(-1.15, this.aimOffsetAngle - dt * 1.4);
        this.mouseScreen.active = false;
      } else if (this.keys.KeyS || this.keys.ArrowDown) {
        this.aimOffsetAngle = Math.min(0.2, this.aimOffsetAngle + dt * 1.4);
        this.mouseScreen.active = false;
      }

      const startX = p.x + p.facing * 58;
      const startY = GROUND_Y - 188;
      let aimX, aimY;

      if (this.mouseScreen.active) {
        aimX = this.mouseScreen.x + st.camera.x;
        aimY = Math.max(95, Math.min(GROUND_Y - 12, this.mouseScreen.y));
        if (Math.abs(aimX - startX) > 20) {
          p.facing = aimX >= startX ? 1 : -1;
        }
      } else {
        aimX = startX + p.facing * Math.cos(this.aimOffsetAngle) * 340;
        aimY = startY + Math.sin(this.aimOffsetAngle) * 340;
      }

      const dx = aimX - startX;
      const dy = aimY - startY;
      const dist = Math.hypot(dx, dy);
      const flightT = Math.max(0.24, Math.min(0.72, dist / 760));
      const vx = dx / flightT;
      const vy = (dy - 0.5 * THROW_GRAVITY * flightT * flightT) / flightT;

      st.aim = {
        startX,
        startY,
        x: aimX,
        y: aimY,
        vel: { vx, vy }
      };
    }

    updateProjectiles(dt) {
      const st = this.state;
      const lv = st.level;

      for (let i = st.projectiles.length - 1; i >= 0; i--) {
        const pr = st.projectiles[i];
        pr.trail.push({ x: pr.x, y: pr.y });
        if (pr.trail.length > 9) pr.trail.shift();

        pr.vy += THROW_GRAVITY * dt;
        pr.vx += WIND_ACCEL * dt;
        pr.x += pr.vx * dt;
        pr.y += pr.vy * dt;
        pr.rot += dt * 16;

        let remove = false;

        // Shed luminous emerald-dust sparks & faint smoke wake from massive spinning boulder
        if (Math.random() < 0.85) {
          this.state.particles.push({
            x: pr.x + (Math.random() - 0.5) * 14,
            y: pr.y + (Math.random() - 0.5) * 14,
            vx: -pr.vx * 0.14 + (Math.random() - 0.5) * 45,
            vy: (Math.random() - 0.5) * 45,
            size: 3 + Math.random() * 3.5,
            life: 0.28,
            maxLife: 0.28,
            rot: 0,
            vrot: 0,
            shard: false,
            streak: true,
            color: "rgba(145, 255, 190, ALPHA)"
          });
        }

        // Check MOVING crystal-target collision (matched to larger 78px boulder + shield deflect + stone pillar bounce!)
        for (let lIdx = 0; lIdx < lv.lamps.length; lIdx++) {
          const lamp = lv.lamps[lIdx];
          if (lamp.broken) continue;
          const headX = lamp.targetX || lamp.x;
          const headY = lamp.targetY || (GROUND_Y - lamp.height + 26);
          const distHead = Math.hypot(pr.x - headX, pr.y - headY);
          if (distHead <= 38) {
            if (lamp.shielded && !pr.deflected) {
              pr.deflected = true;
              pr.vx = -pr.vx * 0.45 - 80;
              pr.vy = -170;
              this.state.shakeTimer = 0.2;
              this.state.blasts.push({ x: headX, y: headY, radius: 105, life: 0.28, maxLife: 0.28, flare: true, color: "rgba(255, 200, 95, ALPHA)" });
              this.spawnBurst(headX, headY, 26, "rgba(245, 195, 80, ALPHA)", true, true);
              UI.showBanner("SHIELD DEFLECTED — TIME YOUR THROW!", true, 1200);
            } else if (!pr.deflected) {
              this.shatterLamp(lamp);
              remove = true;
            }
            break;
          }
          // Stone shaft blocks poorly aimed low throws
          const spireY = GROUND_Y - lamp.height + lamp.height * 0.25;
          if (!pr.deflected && Math.abs(pr.x - lamp.x) <= 25 && pr.y > spireY && pr.y < GROUND_Y) {
            pr.deflected = true;
            pr.vx = -pr.vx * 0.35;
            pr.vy = -110;
            this.spawnBurst(pr.x, pr.y, 14, "rgba(155, 165, 180, ALPHA)", true);
            this.spawnSmoke(pr.x, pr.y, 5, "rgba(120, 130, 145, ALPHA)");
            break;
          }
        }

        if (!remove && pr.y >= GROUND_Y - 4) {
          this.state.shakeTimer = Math.max(this.state.shakeTimer, 0.14);
          this.spawnBurst(pr.x, GROUND_Y - 4, 18, "rgba(155, 165, 180, ALPHA)", true);
          this.spawnSmoke(pr.x, GROUND_Y - 8, 6, "rgba(110, 120, 135, ALPHA)");
          remove = true;
        }

        if (remove || pr.x < 0 || pr.x > WORLD_WIDTH) {
          st.projectiles.splice(i, 1);
        }
      }
    }

    updateShockwaves(dt) {
      const sws = this.state.shockwaves;
      for (let i = sws.length - 1; i >= 0; i--) {
        sws[i].life -= dt;
        if (sws[i].life <= 0) sws.splice(i, 1);
      }
      const bls = this.state.blasts;
      for (let i = bls.length - 1; i >= 0; i--) {
        bls[i].life -= dt;
        if (bls[i].life <= 0) bls.splice(i, 1);
      }
    }

    updateParticles(dt) {
      const pts = this.state.particles;
      for (let i = pts.length - 1; i >= 0; i--) {
        const pt = pts[i];
        pt.life -= dt;
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        if (pt.smoke) {
          pt.vx *= 0.96;
          pt.vy -= 14 * dt;
          pt.size += 22 * dt;
        } else {
          pt.vy += 420 * dt;
          pt.rot += (pt.vrot || 0) * dt;
          if (pt.y > GROUND_Y && pt.vy > 0) {
            pt.y = GROUND_Y;
            pt.vy *= -0.35;
            pt.vx *= 0.6;
          }
        }
        if (pt.life <= 0) pts.splice(i, 1);
      }
    }

    updateStealth(dt) {
      const st = this.state;
      const lv = st.level;
      const p = st.player;

      let exposed = false;
      lv.lamps.forEach((lamp) => {
        if (lamp.broken) {
          lamp.alertLock = 0;
          return;
        }
        const originX = lamp.targetX || lamp.x;
        const originY = lamp.targetY || (GROUND_Y - lamp.height + lamp.height * 0.16);
        const px = p.x;
        const py = GROUND_Y - (p.crouching ? 45 : 75);
        const dist = Math.hypot(px - originX, py - originY);
        const beamAxis = lamp.angle + Math.PI * 0.5;
        const angleToP = Math.atan2(py - originY, px - originX);
        let diff = Math.abs(angleToP - beamAxis);
        if (diff > Math.PI) diff = Math.PI * 2 - diff;

        const hit = !p.hidden && dist <= 405 && diff <= 0.24;
        lamp.alertLock = hit ? 1 : 0;
        if (hit) exposed = true;
      });

      if (exposed) {
        st.detection = Math.min(1, st.detection + dt * DETECTION_FILL_RATE);
        if (st.detection >= 1) {
          st.detectionsCount += 1;
          st.shakeTimer = 0.45;
          st.flashTimer = 0.25;
          st.mode = "gameover";
          UI.hideBanner();
          UI.showGameOver(st.elapsedPlayTime, st.lampsBroken);
        }
      } else {
        st.detection = Math.max(0, st.detection - dt * DETECTION_DECAY_RATE);
      }
    }

    respawnAtEarlierAlcove() {
      const st = this.state;
      const lv = st.level;
      const p = st.player;

      let chosen = lv.alcoves[0];
      for (let i = 0; i < lv.alcoves.length; i++) {
        if (lv.alcoves[i].x <= p.x - 55) chosen = lv.alcoves[i];
      }

      p.x = chosen.x;
      p.vx = 0;
      p.crouching = false;
      p.hidden = false;
      st.detection = 0;
      this.spawnShockwave(chosen.x, GROUND_Y - 60, 14, 120, 0.35, "rgba(110, 255, 165, ALPHA)");
    }

    updateCamera(dt) {
      const st = this.state;
      const targetX = Math.max(0, Math.min(WORLD_WIDTH - VIEW_W, st.player.x - 420));
      st.camera.x += (targetX - st.camera.x) * Math.min(1, dt * 6.5);
    }

    updatePrompt() {
      const st = this.state;
      const lv = st.level;
      const p = st.player;

      st.promptWarning = false;

      if (!lv.tower.fixed && Math.abs(p.x - lv.tower.x) <= lv.tower.interactRange + 25) {
        if (p.form === "banner") {
          st.promptText = "[E] Hack Sentinel Console & Apply CODEBYPASS";
        } else {
          st.promptText = "[T] Switch to Bruce Banner to solve the Sentinel Bug!";
          st.promptWarning = true;
        }
        return;
      }

      if (Math.abs(p.x - lv.gate.x) <= lv.gate.interactRange && !lv.gate.coreInserted) {
        if (!lv.tower.fixed) {
          st.promptText = "Solve the Sentinel Bug first!";
          st.promptWarning = true;
        } else if (p.form === "banner") {
          st.promptText = "[E] Calibrate Gamma Core & Unlock Final Gate!";
        } else {
          st.promptText = "[T] Switch to Bruce Banner to unlock the Final Gate!";
          st.promptWarning = true;
        }
        return;
      }

      if (p.form === "hulk") {
        st.promptText = "Aim with Mouse (or W/S) & Click / [E] to throw stone at Ward Lamps";
      } else {
        st.promptText = p.hidden
          ? "HIDDEN IN SHADOW · Move [A/D] or Transform to Hulk [T]"
          : "[S] Crouch-hide in shadow · [T] Switch to Hulk to destroy lamps";
      }
    }
  }

  window.addEventListener("DOMContentLoaded", () => {
    const game = new Game();
    global.SilentGamma.instance = game;
    game.startLoop();
  });
})(window);
