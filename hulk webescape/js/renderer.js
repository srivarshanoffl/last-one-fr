(function (global) {
  "use strict";

  const VIEW_W = 1280;
  const VIEW_H = 720;

  class Renderer {
    constructor(canvas, assets) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.assets = assets;
      this.fogBands = [
        { x: 0, speed: 18, y: 500, w: 720, h: 130, alpha: 0.18 },
        { x: 520, speed: -12, y: 530, w: 780, h: 120, alpha: 0.16 },
        { x: 960, speed: 22, y: 470, w: 640, h: 140, alpha: 0.14 }
      ];
      this.embers = Array.from({ length: 42 }, (_, i) => ({
        x: (i * 137) % VIEW_W,
        y: (i * 89) % 620,
        r: 1.2 + (i % 3) * 0.9,
        vx: -18 - (i % 4) * 7,
        vy: -14 - (i % 5) * 4,
        emerald: i % 3 === 0
      }));
      this.rainDrops = Array.from({ length: 92 }, (_, i) => ({
        x: (i * 193) % VIEW_W,
        y: (i * 127) % VIEW_H,
        len: 14 + (i % 4) * 7,
        speed: 620 + (i % 5) * 110,
        near: i % 3 === 0
      }));
    }

    render(state) {
      const ctx = this.ctx;
      const lv = state.level;
      const camX = state.camera.x;
      const time = state.time;

      const shakeAmt = state.shakeTimer > 0 ? state.shakeTimer * 36 : 0;
      const sx = shakeAmt ? (Math.random() - 0.5) * shakeAmt : 0;
      const sy = shakeAmt ? (Math.random() - 0.5) * shakeAmt : 0;
      const zoom = 1 + (state.zoomPulse || 0);
      const lightning = state.lightningTimer || 0;

      ctx.save();
      ctx.clearRect(0, 0, VIEW_W, VIEW_H);

      if (zoom > 1.0005) {
        ctx.translate(VIEW_W * 0.5, VIEW_H * 0.62);
        ctx.scale(zoom, zoom);
        ctx.translate(-VIEW_W * 0.5, -VIEW_H * 0.62);
      }

      // 1. Sky & Doom's Fortress Backdrop + Storm Lightning + Volumetric Moonlight God-Rays
      this.drawBackdrop(ctx, camX, lv.worldWidth, time, lightning);

      // 2. Parallax Midground Cliffs & Ruins
      this.drawMidground(ctx, camX);

      // 3. World-space 2.5D scene
      ctx.save();
      ctx.translate(-camX + sx, sy);

      this.drawGround(ctx, lv, camX);
      this.drawShadowAlcoves(ctx, lv, state, time);
      this.drawTowerAndBarrier(ctx, lv, state, time);
      this.drawGate(ctx, lv, state, time);
      this.drawLampsAndDynamicBeams(ctx, lv, state, time);
      this.drawAimTrajectory(ctx, state, time);
      this.drawPlayer(ctx, state, time);
      this.drawProjectilesShockwavesAndParticles(ctx, state);

      ctx.restore();

      // 4. Drifting embers, volumetric mist & foreground silhouette depth
      this.drawAtmosphereVFX(ctx, camX, time, lightning);

      // 5. Cinema color grading, vignette, lightning sheen, flash & detection lock
      this.drawScreenOverlays(ctx, state, camX, lightning);

      ctx.restore();
    }

    drawBackdrop(ctx, camX, worldWidth, time, lightning) {
      const bg = this.assets.get("bgFortress");
      if (bg) {
        const panRange = 220;
        const progress = Math.max(0, Math.min(1, camX / Math.max(1, worldWidth - VIEW_W)));
        const shift = -progress * panRange;
        ctx.drawImage(bg, shift, 0, VIEW_W + panRange, VIEW_H);
      }

      // Distant storm lightning flash & forked bolt over Doom's Citadel
      let flashPulse = 0;
      if (lightning > 0) {
        flashPulse = (lightning > 0.2 || (lightning > 0.05 && lightning < 0.13)) ? Math.min(1, lightning * 4) : 0.15;
        ctx.save();
        ctx.globalCompositeOperation = "screen";
        const boltX = 890 - camX * 0.08;
        const skyGlow = ctx.createRadialGradient(boltX, 110, 12, boltX, 140, 440);
        skyGlow.addColorStop(0, `rgba(190, 225, 255, ${(0.38 * flashPulse).toFixed(2)})`);
        skyGlow.addColorStop(0.5, `rgba(110, 165, 235, ${(0.18 * flashPulse).toFixed(2)})`);
        skyGlow.addColorStop(1, "rgba(60, 110, 190, 0)");
        ctx.fillStyle = skyGlow;
        ctx.fillRect(0, 0, VIEW_W, 480);

        if (flashPulse > 0.35) {
          ctx.strokeStyle = `rgba(225, 245, 255, ${(0.82 * flashPulse).toFixed(2)})`;
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(boltX, 18);
          ctx.lineTo(boltX - 24, 92);
          ctx.lineTo(boltX + 16, 152);
          ctx.lineTo(boltX - 18, 248);
          ctx.stroke();
        }
        ctx.restore();
      }

      // Volumetric moonlight god-rays slanting from cloud break
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      for (let i = 0; i < 4; i++) {
        const rx = 210 + i * 185 - camX * 0.04;
        const pulse = 0.05 + 0.025 * Math.sin(time * 0.9 + i * 1.4) + flashPulse * 0.04;
        const rg = ctx.createLinearGradient(rx, 40, rx + 290, 640);
        rg.addColorStop(0, `rgba(170, 210, 250, ${pulse.toFixed(3)})`);
        rg.addColorStop(1, "rgba(120, 165, 220, 0)");
        ctx.fillStyle = rg;
        ctx.beginPath();
        ctx.moveTo(rx - 45, 30);
        ctx.lineTo(rx + 68, 30);
        ctx.lineTo(rx + 390, 650);
        ctx.lineTo(rx + 145, 650);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    drawMidground(ctx, camX) {
      const mid = this.assets.get("bgMidground");
      if (mid) {
        const tileW = 2560;
        const parallaxX = -((camX * 0.28) % tileW);
        ctx.globalAlpha = 0.94;
        ctx.drawImage(mid, parallaxX, 38, tileW, 640);
        ctx.drawImage(mid, parallaxX + tileW, 38, tileW, 640);
        ctx.globalAlpha = 1;
      }
    }

    drawGround(ctx, lv, camX) {
      const gy = lv.groundY - 10;
      const tile = this.assets.get("tileGround");
      const startX = Math.max(0, Math.floor(camX / 256) * 256 - 256);
      const endX = Math.min(lv.worldWidth, camX + VIEW_W + 256);

      // Soft horizon atmospheric haze blending midground into walkway
      ctx.save();
      const mistG = ctx.createLinearGradient(0, gy - 54, 0, gy + 12);
      mistG.addColorStop(0, "rgba(18, 28, 42, 0)");
      mistG.addColorStop(1, "rgba(10, 16, 26, 0.72)");
      ctx.fillStyle = mistG;
      ctx.fillRect(camX, gy - 54, VIEW_W, 66);

      if (tile) {
        for (let x = startX; x <= endX; x += 256) {
          ctx.drawImage(tile, x, gy, 256, 140);
        }
      }

      // Wet rain-slicked moonlight rim highlight across top bridge flagstones
      const sheenG = ctx.createLinearGradient(0, gy + 4, 0, gy + 28);
      sheenG.addColorStop(0, "rgba(140, 185, 225, 0.16)");
      sheenG.addColorStop(1, "rgba(20, 35, 55, 0)");
      ctx.fillStyle = sheenG;
      ctx.fillRect(camX, gy + 4, VIEW_W, 24);
      ctx.restore();
    }

    drawShadowAlcoves(ctx, lv, state, time) {
      const gy = lv.groundY;
      lv.alcoves.forEach((a) => {
        const isBannerHidden =
          state.player.hidden && Math.abs(state.player.x - a.x) <= 68;
        ctx.save();
        const sg = ctx.createRadialGradient(a.x, gy - 35, 8, a.x, gy - 35, 84);
        sg.addColorStop(0, isBannerHidden ? "rgba(90, 175, 255, 0.22)" : "rgba(5, 8, 14, 0.55)");
        sg.addColorStop(1, "rgba(5, 8, 14, 0)");
        ctx.fillStyle = sg;
        ctx.beginPath();
        ctx.ellipse(a.x, gy - 2, 74, 18, 0, 0, Math.PI * 2);
        ctx.fill();

        if (isBannerHidden) {
          const pulse = 0.72 + 0.28 * Math.sin(time * 5);
          ctx.font = "700 11px 'Cascadia Code', Consolas, monospace";
          ctx.textAlign = "center";
          ctx.fillStyle = `rgba(145, 215, 255, ${pulse.toFixed(2)})`;
          ctx.fillText("SHADOW CONCEALED", a.x, gy - 134);
        }
        ctx.restore();
      });
    }

    drawTowerAndBarrier(ctx, lv, state, time) {
      const t = lv.tower;
      const gy = lv.groundY;
      const img = this.assets.get("tower");
      ctx.save();

      if (img) {
        const h = t.height;
        const w = h * (img.width / img.height);
        ctx.drawImage(img, t.x - w / 2, gy - h + 8, w, h);
      }

      const dishX = t.x - 6;
      const dishY = gy - t.height + 52;
      if (!t.fixed) {
        const rg = ctx.createRadialGradient(dishX, dishY, 4, dishX, dishY, 54);
        rg.addColorStop(0, "rgba(255, 130, 88, 0.95)");
        rg.addColorStop(1, "rgba(255, 110, 75, 0)");
        ctx.fillStyle = rg;
        ctx.beginPath();
        ctx.arc(dishX, dishY, 54, 0, Math.PI * 2);
        ctx.fill();

        // Heavy VFX energy barrier wall
        const bx = t.barrierX;
        const bh = 335;
        const flicker = 0.72 + 0.28 * Math.sin(time * 12);
        ctx.save();
        ctx.globalCompositeOperation = "screen";
        const bg = ctx.createLinearGradient(bx - 28, 0, bx + 28, 0);
        bg.addColorStop(0, "rgba(255, 95, 70, 0)");
        bg.addColorStop(0.5, `rgba(255, 130, 86, ${(0.65 * flicker).toFixed(2)})`);
        bg.addColorStop(1, "rgba(255, 95, 70, 0)");
        ctx.fillStyle = bg;
        ctx.fillRect(bx - 28, gy - bh, 56, bh);

        ctx.strokeStyle = `rgba(255, 205, 135, ${(0.95 * flicker).toFixed(2)})`;
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.moveTo(bx, gy - bh);
        ctx.lineTo(bx, gy + 4);
        ctx.stroke();

        // Crackling arc ripples
        ctx.strokeStyle = "rgba(255, 230, 175, 0.78)";
        ctx.lineWidth = 1.8;
        for (let y = gy - bh + 18; y < gy - 10; y += 26) {
          const j = Math.sin(time * 19 + y * 0.2) * 11;
          ctx.beginPath();
          ctx.moveTo(bx - 12, y + j);
          ctx.lineTo(bx + 12, y - j);
          ctx.stroke();
        }

        // Dish-to-barrier emitter beam
        ctx.strokeStyle = "rgba(255, 165, 110, 0.78)";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(dishX, dishY);
        ctx.lineTo(bx, gy - bh + 16);
        ctx.stroke();
        ctx.restore();
      } else {
        // Unlocked cyan-emerald glow on tower dish
        const rg = ctx.createRadialGradient(dishX, dishY, 3, dishX, dishY, 38);
        rg.addColorStop(0, "rgba(110, 255, 180, 0.75)");
        rg.addColorStop(1, "rgba(50, 210, 120, 0)");
        ctx.fillStyle = rg;
        ctx.beginPath();
        ctx.arc(dishX, dishY, 38, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    drawGate(ctx, lv, state, time) {
      const g = lv.gate;
      const gy = lv.groundY;
      const img = this.assets.get("gate");
      ctx.save();

      if (g.openProgress > 0.02) {
        ctx.save();
        ctx.globalCompositeOperation = "screen";
        const k = Math.min(1, g.openProgress);
        const pg = ctx.createRadialGradient(g.x, gy - 135, 14, g.x, gy - 135, 165 * k + 25);
        pg.addColorStop(0, `rgba(210, 255, 230, ${(0.95 * k).toFixed(2)})`);
        pg.addColorStop(0.45, `rgba(65, 240, 135, ${(0.65 * k).toFixed(2)})`);
        pg.addColorStop(1, "rgba(20, 120, 60, 0)");
        ctx.fillStyle = pg;
        ctx.beginPath();
        ctx.arc(g.x, gy - 135, 190, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      if (img) {
        const h = g.height;
        const w = h * (img.width / img.height);
        ctx.drawImage(img, g.x - w / 2, gy - h + 10, w, h);

        const sockX = g.x - w * 0.335;
        const sockY = gy - h * 0.355;
        if (g.coreInserted) {
          const coreImg = this.assets.get("core");
          if (coreImg) ctx.drawImage(coreImg, sockX - 24, sockY - 24, 48, 48);
          const rg = ctx.createRadialGradient(sockX, sockY, 4, sockX, sockY, 72);
          rg.addColorStop(0, "rgba(165, 255, 205, 0.95)");
          rg.addColorStop(1, "rgba(50, 230, 120, 0)");
          ctx.fillStyle = rg;
          ctx.beginPath();
          ctx.arc(sockX, sockY, 72, 0, Math.PI * 2);
          ctx.fill();
        } else {
          const pulse = 0.4 + 0.25 * Math.sin(time * 3.5);
          ctx.strokeStyle = `rgba(114, 200, 255, ${pulse.toFixed(2)})`;
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.arc(sockX, sockY, 22, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
      ctx.restore();
    }

    drawLampsAndDynamicBeams(ctx, lv, state, time) {
      const gy = lv.groundY;
      const intactImg = this.assets.get("lampIntact");
      const brokenImg = this.assets.get("lampBroken");

      lv.lamps.forEach((lamp) => {
        ctx.save();
        if (lamp.broken) {
          // Grounded shadow beneath ruined pedestal
          ctx.fillStyle = "rgba(0, 0, 0, 0.55)";
          ctx.beginPath();
          ctx.ellipse(lamp.x, gy + 4, 42, 9, 0, 0, Math.PI * 2);
          ctx.fill();

          if (brokenImg) {
            const h = lamp.height * 0.56;
            const w = h * (brokenImg.width / brokenImg.height);
            ctx.drawImage(brokenImg, lamp.x - w / 2, gy - h + 8, w, h);
          }
          // Continuous rising smoke & glowing short-circuit embers from shattered stump
          const stumpY = gy - lamp.height * 0.46;
          for (let i = 0; i < 4; i++) {
            const age = (time * 0.9 + i * 0.25 + lamp.id * 0.2) % 1;
            const sx = lamp.x + Math.sin(age * 7 + lamp.id) * 16;
            const sy = stumpY - age * 76;
            const sa = (1 - age) * 0.36;
            ctx.fillStyle = `rgba(110, 140, 165, ${sa.toFixed(2)})`;
            ctx.beginPath();
            ctx.arc(sx, sy, 6 + age * 16, 0, Math.PI * 2);
            ctx.fill();
            if (age < 0.45) {
              ctx.fillStyle = `rgba(130, 255, 185, ${((0.45 - age) * 1.4).toFixed(2)})`;
              ctx.beginPath();
              ctx.arc(sx + Math.cos(time * 16 + i) * 5, sy + 6, 1.8, 0, Math.PI * 2);
              ctx.fill();
            }
          }
          ctx.restore();
          return;
        }

        // Ground contact AO + faint emerald lamp pedestal glow pool
        ctx.fillStyle = "rgba(0, 0, 0, 0.58)";
        ctx.beginPath();
        ctx.ellipse(lamp.x, gy + 4, 44, 10, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.save();
        ctx.globalCompositeOperation = "screen";
        const baseGlow = ctx.createRadialGradient(lamp.x, gy, 4, lamp.x, gy, 72);
        baseGlow.addColorStop(0, "rgba(85, 240, 150, 0.16)");
        baseGlow.addColorStop(1, "rgba(40, 180, 100, 0)");
        ctx.fillStyle = baseGlow;
        ctx.beginPath();
        ctx.ellipse(lamp.x, gy + 2, 72, 16, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        const h = lamp.height;
        const w = intactImg ? h * (intactImg.width / intactImg.height) : 84;
        if (intactImg) {
          ctx.drawImage(intactImg, lamp.x - w / 2, gy - h + 10, w, h);
        }

        const spireX = lamp.x;
        const spireY = gy - h + h * 0.16;
        const originX = lamp.targetX || spireX;
        const originY = lamp.targetY || (gy - h + 26);
        const alert = lamp.alertLock > 0;

        // Horizontal arcane rail & dual-layer crackling lightning tether
        ctx.save();
        ctx.strokeStyle = "rgba(110, 220, 175, 0.24)";
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 5]);
        ctx.beginPath();
        ctx.moveTo(spireX - lamp.orbitAmpX, originY);
        ctx.lineTo(spireX + lamp.orbitAmpX, originY);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.globalCompositeOperation = "screen";
        const midTX = (spireX + originX) * 0.5 + Math.sin(time * 26 + lamp.id) * 7;
        const midTY = (spireY + originY) * 0.5 + Math.cos(time * 22 + lamp.id) * 5;
        ctx.strokeStyle = alert ? "rgba(255, 110, 85, 0.45)" : "rgba(75, 245, 145, 0.42)";
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(spireX, spireY);
        ctx.lineTo(midTX, midTY);
        ctx.lineTo(originX, originY);
        ctx.stroke();

        ctx.strokeStyle = alert ? "rgba(255, 200, 175, 0.95)" : "rgba(195, 255, 220, 0.95)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(spireX, spireY);
        ctx.lineTo(midTX, midTY);
        ctx.lineTo(originX, originY);
        ctx.stroke();

        // Moving floating Crystal Core target orb
        const coreImg = this.assets.get("core");
        if (coreImg) {
          ctx.drawImage(coreImg, originX - 22, originY - 22, 44, 44);
        }
        ctx.restore();

        // Pulsing crystal lantern core + crossed anamorphic cinema lens flare
        const halo = ctx.createRadialGradient(originX, originY, 4, originX, originY, 70);
        halo.addColorStop(0, alert ? "rgba(255, 175, 145, 0.98)" : "rgba(195, 255, 225, 0.98)");
        halo.addColorStop(0.42, alert ? "rgba(255, 85, 70, 0.48)" : "rgba(65, 240, 130, 0.5)");
        halo.addColorStop(1, "rgba(25, 160, 75, 0)");
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(originX, originY, 70, 0, Math.PI * 2);
        ctx.fill();

        ctx.save();
        ctx.globalCompositeOperation = "screen";
        const flareW = 120 + Math.sin(time * 5 + lamp.id) * 16;
        const flareG = ctx.createLinearGradient(originX - flareW, originY, originX + flareW, originY);
        flareG.addColorStop(0, "rgba(95, 255, 170, 0)");
        flareG.addColorStop(0.5, alert ? "rgba(255, 165, 140, 0.58)" : "rgba(180, 255, 220, 0.56)");
        flareG.addColorStop(1, "rgba(95, 255, 170, 0)");
        ctx.fillStyle = flareG;
        ctx.fillRect(originX - flareW, originY - 2, flareW * 2, 4);
        const flareV = 34;
        const flareVG = ctx.createLinearGradient(originX, originY - flareV, originX, originY + flareV);
        flareVG.addColorStop(0, "rgba(95, 255, 170, 0)");
        flareVG.addColorStop(0.5, alert ? "rgba(255, 175, 150, 0.4)" : "rgba(185, 255, 225, 0.4)");
        flareVG.addColorStop(1, "rgba(95, 255, 170, 0)");
        ctx.fillStyle = flareVG;
        ctx.fillRect(originX - 1.5, originY - flareV, 3, flareV * 2);
        ctx.restore();

        // Dual-cone dynamic sweeping volumetric beam in mid-air (NO ground-scanning floor ovals!)
        const beamLen = 400;
        const halfSpread = 0.24;
        const a1 = lamp.angle - halfSpread + Math.PI * 0.5;
        const a2 = lamp.angle + halfSpread + Math.PI * 0.5;
        const x1 = originX + Math.cos(a1) * beamLen;
        const y1 = originY + Math.sin(a1) * beamLen;
        const x2 = originX + Math.cos(a2) * beamLen;
        const y2 = originY + Math.sin(a2) * beamLen;
        const midX = (x1 + x2) * 0.5;
        const midY = (y1 + y2) * 0.5;

        const ca1 = lamp.angle - 0.08 + Math.PI * 0.5;
        const ca2 = lamp.angle + 0.08 + Math.PI * 0.5;

        ctx.save();
        ctx.globalCompositeOperation = "screen";
        const beamGrad = ctx.createLinearGradient(originX, originY, midX, midY);
        if (alert) {
          beamGrad.addColorStop(0, "rgba(255, 155, 130, 0.68)");
          beamGrad.addColorStop(0.55, "rgba(255, 75, 65, 0.28)");
          beamGrad.addColorStop(1, "rgba(255, 60, 60, 0)");
        } else {
          beamGrad.addColorStop(0, "rgba(165, 255, 205, 0.62)");
          beamGrad.addColorStop(0.55, "rgba(64, 232, 128, 0.25)");
          beamGrad.addColorStop(1, "rgba(48, 224, 118, 0)");
        }
        ctx.fillStyle = beamGrad;
        ctx.beginPath();
        ctx.moveTo(originX, originY);
        ctx.lineTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.closePath();
        ctx.fill();

        // Focused brighter inner caustic cone
        ctx.globalAlpha = 0.45;
        ctx.beginPath();
        ctx.moveTo(originX, originY);
        ctx.lineTo(originX + Math.cos(ca1) * (beamLen * 0.85), originY + Math.sin(ca1) * (beamLen * 0.85));
        ctx.lineTo(originX + Math.cos(ca2) * (beamLen * 0.85), originY + Math.sin(ca2) * (beamLen * 0.85));
        ctx.closePath();
        ctx.fill();
        ctx.globalAlpha = 1;

        // Crisp inner arcane ray
        ctx.strokeStyle = alert ? "rgba(255, 180, 160, 0.55)" : "rgba(195, 255, 220, 0.45)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(originX, originY);
        ctx.lineTo(midX, midY);
        ctx.stroke();

        // If Hulk aims near this lamp crystal, highlight target ring
        if (state.player.form === "hulk" && state.aim && Math.hypot(state.aim.x - originX, state.aim.y - originY) <= 65) {
          ctx.strokeStyle = lamp.shielded ? "rgba(255, 110, 90, 0.9)" : "rgba(255, 225, 120, 0.92)";
          ctx.lineWidth = 2.4;
          ctx.setLineDash([6, 4]);
          ctx.beginPath();
          ctx.arc(originX, originY, 34 + Math.sin(time * 8) * 3, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);
        }

        // Rotating arcane shield shell on shuttered lamps (Lamps 3-5)
        if (lamp.hasShutter) {
          if (lamp.shielded) {
            ctx.strokeStyle = "rgba(245, 185, 66, 0.92)";
            ctx.lineWidth = 3.2;
            ctx.beginPath();
            ctx.arc(originX, originY, 31, time * 4, time * 4 + Math.PI * 1.4);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(originX, originY, 31, time * 4 + Math.PI, time * 4 + Math.PI * 2.2);
            ctx.stroke();

            ctx.fillStyle = "rgba(245, 185, 66, 0.22)";
            ctx.beginPath();
            ctx.arc(originX, originY, 29, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.strokeStyle = "rgba(110, 255, 175, 0.35)";
            ctx.lineWidth = 1.5;
            ctx.setLineDash([4, 6]);
            ctx.beginPath();
            ctx.arc(originX, originY, 34, 0, Math.PI * 2);
            ctx.stroke();
            ctx.setLineDash([]);
          }
        }
        ctx.restore();
        ctx.restore();
      });
    }

    drawAimTrajectory(ctx, state, time) {
      const p = state.player;
      if (state.mode !== "playing" || p.form !== "hulk" || !state.aim || !state.aim.vel) return;

      const { startX, startY, vel, x: aimX, y: aimY } = state.aim;
      const G = 920;

      ctx.save();
      // Short partial launch arc only (6 dots near Hulk — player must judge wind & drop!)
      for (let i = 1; i <= 6; i++) {
        const t = i * 0.045;
        const px = startX + vel.vx * t;
        const py = startY + vel.vy * t + 0.5 * G * t * t;
        if (py > state.level.groundY + 4) break;
        const alpha = 0.85 * (1 - i / 7.5);
        ctx.fillStyle = `rgba(115, 255, 168, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(px, py, 3.2 - i * 0.25, 0, Math.PI * 2);
        ctx.fill();
      }

      // Dynamic aim crosshair reticle + crosswind cue
      const r = 13 + Math.sin(time * 8) * 2;
      ctx.strokeStyle = p.throwCooldown > 0 ? "rgba(245, 185, 66, 0.65)" : "rgba(130, 255, 180, 0.88)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(aimX, aimY, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(aimX - r - 5, aimY);
      ctx.lineTo(aimX - r + 4, aimY);
      ctx.moveTo(aimX + r - 4, aimY);
      ctx.lineTo(aimX + r + 5, aimY);
      ctx.moveTo(aimX, aimY - r - 5);
      ctx.lineTo(aimX, aimY - r + 4);
      ctx.moveTo(aimX, aimY + r - 4);
      ctx.lineTo(aimX, aimY + r + 5);
      ctx.stroke();

      ctx.font = "700 10px 'Cascadia Code', Consolas, monospace";
      ctx.textAlign = "center";
      ctx.fillStyle = "rgba(155, 210, 255, 0.78)";
      ctx.fillText("◀ WIND", aimX, aimY + r + 15);
      ctx.restore();
    }

    drawPlayer(ctx, state, time) {
      const p = state.player;
      const gy = state.level.groundY;
      ctx.save();
      ctx.translate(p.x, gy + 2);

      // Deeper grounded contact shadow + emerald gamma surge aura during windup/transform
      const shadowRx = p.form === "hulk" ? 56 : 22;
      ctx.fillStyle = "rgba(0, 0, 0, 0.66)";
      ctx.beginPath();
      ctx.ellipse(0, 0, shadowRx, 10, 0, 0, Math.PI * 2);
      ctx.fill();

      if (p.form === "hulk" && (p.throwWindup > 0 || p.transformTimer > 0)) {
        ctx.save();
        ctx.globalCompositeOperation = "screen";
        const pulseA = p.transformTimer > 0 ? 0.58 : 0.36;
        const aura = ctx.createRadialGradient(0, -84, 10, 0, -84, 120);
        aura.addColorStop(0, `rgba(115, 255, 175, ${pulseA})`);
        aura.addColorStop(1, "rgba(40, 190, 100, 0)");
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(0, -84, 120, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      if (p.hidden) ctx.globalAlpha = 0.72;

      const sheetKey = p.form === "hulk" ? "hulkSheet" : "bannerSheet";
      const sheet = this.assets.get(sheetKey);
      const frameW = p.form === "hulk" ? 512 : 224;
      const frameH = p.form === "hulk" ? 512 : 256;
      const drawH = p.form === "hulk" ? 286 : 130;
      const drawW = drawH * (frameW / frameH);
      const breathY = (p.form === "hulk" && p.animFrame === 0) ? 1 + Math.sin(time * 3.4) * 0.012 : 1;

      ctx.save();
      ctx.scale(p.facing, breathY);

      if (sheet) {
        ctx.drawImage(sheet, p.animFrame * frameW, 0, frameW, frameH, -drawW / 2, -drawH + 12, drawW, drawH);
      }

      // Gamma Core glow harnessed cleanly at Banner's satchel/chest (keep Hulk's torso natural)
      if (!state.level.gate.coreInserted && p.form === "banner") {
        const coreImg = this.assets.get("core");
        const cx = -4;
        const cy = p.crouching ? -48 : -78;
        const cSize = 16;
        if (coreImg) ctx.drawImage(coreImg, cx - cSize / 2, cy - cSize / 2, cSize, cSize);
      }

      ctx.restore();

      // Heavy Gamma transformation energy pillar + burst
      if (p.transformTimer > 0) {
        const k = p.transformTimer / 0.42;
        ctx.save();
        ctx.globalCompositeOperation = "screen";
        const pillar = ctx.createLinearGradient(-45, 0, 45, 0);
        pillar.addColorStop(0, "rgba(80, 245, 145, 0)");
        pillar.addColorStop(0.5, `rgba(145, 255, 195, ${(0.55 * k).toFixed(2)})`);
        pillar.addColorStop(1, "rgba(80, 245, 145, 0)");
        ctx.fillStyle = pillar;
        ctx.fillRect(-45, -360, 90, 360);

        const rg = ctx.createRadialGradient(0, -78, 8, 0, -78, 145 * (1.2 - k * 0.4));
        rg.addColorStop(0, `rgba(210, 255, 230, ${(0.92 * k).toFixed(2)})`);
        rg.addColorStop(0.5, `rgba(60, 235, 130, ${(0.52 * k).toFixed(2)})`);
        rg.addColorStop(1, "rgba(30, 180, 90, 0)");
        ctx.fillStyle = rg;
        ctx.beginPath();
        ctx.arc(0, -78, 145, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      ctx.restore();
    }

    drawProjectilesShockwavesAndParticles(ctx, state) {
      const stoneImg = this.assets.get("projBoulderStone");

      // Additive radial blast blooms & expanding shockwaves
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      if (state.blasts) {
        state.blasts.forEach((bl) => {
          const k = bl.life / bl.maxLife;
          const r = bl.radius * (1.25 - 0.35 * k);
          const bg = ctx.createRadialGradient(bl.x, bl.y, 4, bl.x, bl.y, r);
          bg.addColorStop(0, bl.color.replace("ALPHA", (0.95 * k).toFixed(2)));
          bg.addColorStop(0.5, bl.color.replace("ALPHA", (0.45 * k).toFixed(2)));
          bg.addColorStop(1, bl.color.replace("ALPHA", "0"));
          ctx.fillStyle = bg;
          ctx.beginPath();
          ctx.arc(bl.x, bl.y, r, 0, Math.PI * 2);
          ctx.fill();

          if (bl.flare) {
            const fw = r * 2.6;
            const fg = ctx.createLinearGradient(bl.x - fw, bl.y, bl.x + fw, bl.y);
            fg.addColorStop(0, bl.color.replace("ALPHA", "0"));
            fg.addColorStop(0.5, bl.color.replace("ALPHA", (0.85 * k).toFixed(2)));
            fg.addColorStop(1, bl.color.replace("ALPHA", "0"));
            ctx.fillStyle = fg;
            ctx.fillRect(bl.x - fw, bl.y - 3.5, fw * 2, 7);
          }
        });
      }

      state.shockwaves.forEach((sw) => {
        const k = 1 - sw.life / sw.maxLife;
        const r = sw.startR + (sw.endR - sw.startR) * k;
        const alpha = Math.max(0, (1 - k) * 0.9);
        ctx.strokeStyle = sw.color.replace("ALPHA", alpha.toFixed(2));
        ctx.lineWidth = 6 * (1 - k * 0.7);
        ctx.beginPath();
        ctx.arc(sw.x, sw.y, r, 0, Math.PI * 2);
        ctx.stroke();
      });

      // Massive thrown boulder + dual-layer glowing energy trail & kinetic halo
      state.projectiles.forEach((pr) => {
        if (pr.trail.length > 1) {
          for (let i = 1; i < pr.trail.length; i++) {
            const p0 = pr.trail[i - 1];
            const p1 = pr.trail[i];
            const frac = i / pr.trail.length;
            ctx.strokeStyle = `rgba(95, 255, 165, ${(frac * 0.45).toFixed(2)})`;
            ctx.lineWidth = 8 + frac * 22;
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(p0.x, p0.y);
            ctx.lineTo(p1.x, p1.y);
            ctx.stroke();

            ctx.strokeStyle = `rgba(215, 255, 230, ${(frac * 0.7).toFixed(2)})`;
            ctx.lineWidth = 2 + frac * 7;
            ctx.beginPath();
            ctx.moveTo(p0.x, p0.y);
            ctx.lineTo(p1.x, p1.y);
            ctx.stroke();
          }
        }
        const aura = ctx.createRadialGradient(pr.x, pr.y, 10, pr.x, pr.y, 56);
        aura.addColorStop(0, "rgba(155, 255, 195, 0.48)");
        aura.addColorStop(1, "rgba(70, 220, 140, 0)");
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(pr.x, pr.y, 56, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();

      ctx.save();
      state.projectiles.forEach((pr) => {
        ctx.save();
        ctx.translate(pr.x, pr.y);
        ctx.rotate(pr.rot);
        if (stoneImg) ctx.drawImage(stoneImg, -68, -24, 136, 48);
        ctx.restore();
      });

      // Velocity-aligned spark streaks, volumetric smoke clouds, crystal shards & debris
      state.particles.forEach((pt) => {
        const a = Math.max(0, pt.life / pt.maxLife);
        ctx.save();
        if (pt.smoke) {
          const sg = ctx.createRadialGradient(pt.x, pt.y, 2, pt.x, pt.y, pt.size);
          sg.addColorStop(0, pt.color.replace("ALPHA", (a * 0.34).toFixed(2)));
          sg.addColorStop(1, pt.color.replace("ALPHA", "0"));
          ctx.fillStyle = sg;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
          ctx.fill();
        } else if (pt.streak) {
          ctx.globalCompositeOperation = "screen";
          ctx.strokeStyle = pt.color.replace("ALPHA", a.toFixed(2));
          ctx.lineWidth = Math.max(1.8, pt.size * 0.5);
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(pt.x, pt.y);
          ctx.lineTo(pt.x - pt.vx * 0.055, pt.y - pt.vy * 0.055);
          ctx.stroke();
        } else {
          ctx.translate(pt.x, pt.y);
          ctx.rotate(pt.rot || 0);
          ctx.fillStyle = pt.color.replace("ALPHA", a.toFixed(2));
          if (pt.shard) {
            ctx.beginPath();
            ctx.moveTo(-pt.size, -pt.size * 0.5);
            ctx.lineTo(pt.size, 0);
            ctx.lineTo(-pt.size * 0.4, pt.size);
            ctx.closePath();
            ctx.fill();
          } else {
            ctx.beginPath();
            ctx.arc(0, 0, pt.size * (0.4 + 0.6 * a), 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.restore();
      });
      ctx.restore();
    }

    drawAtmosphereVFX(ctx, camX, time, lightning) {
      // Drifting mist bands
      ctx.save();
      this.fogBands.forEach((f) => {
        const x = ((f.x + time * f.speed - camX * 0.55) % (VIEW_W + f.w)) - f.w;
        const fg = ctx.createRadialGradient(x + f.w * 0.5, f.y, 10, x + f.w * 0.5, f.y, f.w * 0.5);
        fg.addColorStop(0, `rgba(115, 160, 205, ${f.alpha})`);
        fg.addColorStop(1, "rgba(115, 160, 205, 0)");
        ctx.fillStyle = fg;
        ctx.fillRect(x, f.y - f.h * 0.5, f.w, f.h);
      });

      // Slanted driving night storm rain across 2 parallax depths
      ctx.lineCap = "round";
      this.rainDrops.forEach((rd) => {
        const speedMul = rd.near ? 1.15 : 0.72;
        const pxMul = rd.near ? 1.18 : 0.55;
        const ry = ((rd.y + time * rd.speed * speedMul) % VIEW_H);
        const rx = ((rd.x - time * 195 * speedMul - camX * pxMul) % VIEW_W + VIEW_W) % VIEW_W;
        ctx.strokeStyle = rd.near ? "rgba(175, 210, 245, 0.22)" : "rgba(135, 175, 220, 0.11)";
        ctx.lineWidth = rd.near ? 1.35 : 0.9;
        ctx.beginPath();
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx - rd.len * 0.34, ry + rd.len);
        ctx.stroke();
      });

      // Subtle raindrop splash crown ripples across stone walkway
      for (let i = 0; i < 14; i++) {
        const phase = (time * 3.8 + i * 0.43) % 1;
        if (phase < 0.35) {
          const sx = ((i * 117 - camX) % VIEW_W + VIEW_W) % VIEW_W;
          const sy = 592 + (i % 3) * 4;
          const r = 2 + phase * 18;
          ctx.strokeStyle = `rgba(175, 215, 250, ${(0.28 * (0.35 - phase) / 0.35).toFixed(2)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.ellipse(sx, sy, r, r * 0.28, 0, Math.PI, Math.PI * 2);
          ctx.stroke();
        }
      }

      // Drifting atmospheric embers & arcane dust
      this.embers.forEach((e) => {
        const ex = ((e.x + time * e.vx - camX * 0.35) % VIEW_W + VIEW_W) % VIEW_W;
        const ey = ((e.y + time * e.vy) % 620 + 620) % 620;
        const a = 0.28 + 0.24 * Math.sin(time * 3 + e.x);
        ctx.fillStyle = e.emerald
          ? `rgba(105, 255, 165, ${a.toFixed(2)})`
          : `rgba(170, 205, 240, ${(a * 0.72).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(ex, ey, e.r, 0, Math.PI * 2);
        ctx.fill();
      });

      // Fast foreground parallax silhouette rocks along lower cinema edge
      ctx.fillStyle = "rgba(5, 8, 14, 0.78)";
      for (let i = 0; i < 6; i++) {
        const rx = ((i * 420 - camX * 1.38) % (VIEW_W + 420) + (VIEW_W + 420)) % (VIEW_W + 420) - 210;
        ctx.beginPath();
        ctx.moveTo(rx - 90, VIEW_H);
        ctx.lineTo(rx - 35, VIEW_H - 36 - (i % 3) * 12);
        ctx.lineTo(rx + 25, VIEW_H - 22);
        ctx.lineTo(rx + 85, VIEW_H);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    drawScreenOverlays(ctx, state, camX, lightning) {
      // Subtle atmospheric film vignette + cool night edge framing
      ctx.save();
      const cinemaVig = ctx.createRadialGradient(VIEW_W * 0.5, VIEW_H * 0.48, 360, VIEW_W * 0.5, VIEW_H * 0.5, 820);
      cinemaVig.addColorStop(0, "rgba(0, 0, 0, 0)");
      cinemaVig.addColorStop(1, "rgba(3, 6, 12, 0.52)");
      ctx.fillStyle = cinemaVig;
      ctx.fillRect(0, 0, VIEW_W, VIEW_H);

      if (lightning > 0.14) {
        ctx.fillStyle = `rgba(195, 225, 255, ${Math.min(0.14, lightning * 0.38).toFixed(2)})`;
        ctx.fillRect(0, 0, VIEW_W, VIEW_H);
      }

      // Flash pulse on transform or lamp shatter
      if (state.flashTimer > 0) {
        const a = Math.min(0.34, state.flashTimer * 1.15);
        ctx.fillStyle = `rgba(120, 255, 180, ${a.toFixed(2)})`;
        ctx.fillRect(0, 0, VIEW_W, VIEW_H);
      }
      ctx.restore();

      const det = state.detection;
      if (det <= 0.01) return;

      ctx.save();
      const vigAlpha = Math.min(0.45, det * 0.42);
      const vg = ctx.createRadialGradient(VIEW_W / 2, VIEW_H / 2, 340, VIEW_W / 2, VIEW_H / 2, 740);
      vg.addColorStop(0, "rgba(0,0,0,0)");
      vg.addColorStop(1, det > 0.65
        ? `rgba(255, 70, 70, ${vigAlpha.toFixed(2)})`
        : `rgba(89, 242, 142, ${(vigAlpha * 0.8).toFixed(2)})`);
      ctx.fillStyle = vg;
      ctx.fillRect(0, 0, VIEW_W, VIEW_H);

      const sx = state.player.x - camX;
      const sy = state.player.y - (state.player.form === "hulk" ? 215 : 150);
      const barW = 92;
      const barH = 10;

      ctx.fillStyle = "rgba(8, 12, 18, 0.9)";
      ctx.strokeStyle = det > 0.65 ? "#ff6b6b" : "#59f28e";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(sx - barW / 2, sy, barW, barH, 5);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = det > 0.65 ? "#ff5d5d" : det > 0.35 ? "#f5b942" : "#59f28e";
      ctx.beginPath();
      ctx.roundRect(sx - barW / 2 + 2, sy + 2, (barW - 4) * Math.min(1, det), barH - 4, 3);
      ctx.fill();

      ctx.font = "700 10px 'Cascadia Code', Consolas, monospace";
      ctx.textAlign = "center";
      ctx.fillStyle = det > 0.65 ? "#ff9b9b" : "#a8f7c4";
      ctx.fillText(det > 0.65 ? `WARD LOCK ${(det * 0.1).toFixed(2)}s` : `LIGHT ${(det * 0.1).toFixed(2)}s / 0.1s`, sx, sy - 6);
      ctx.restore();
    }
  }

  global.SilentGamma = global.SilentGamma || {};
  global.SilentGamma.Renderer = Renderer;
})(window);
