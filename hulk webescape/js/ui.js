(function (global) {
  "use strict";

  class UIController {
    constructor() {
      this.hud = document.getElementById("hud");
      this.charName = document.getElementById("hudCharName");
      this.charDot = document.getElementById("hudCharDot");
      this.objective = document.getElementById("hudObjective");
      this.lampsCount = document.getElementById("hudLampsCount");
      this.actionHint = document.getElementById("hudActionHint");
      this.promptBar = document.getElementById("promptBar");
      this.systemBanner = document.getElementById("systemBanner");

      this.bugPanel = document.getElementById("bugPanel");
      this.bugBadge = document.getElementById("bugBadge");
      this.livePill = document.getElementById("liveTrackingPill");
      this.bugLineHighlight = document.getElementById("bugLineHighlight");
      this.teleTrackingVal = document.getElementById("teleTrackingVal");
      this.teleGridStatus = document.getElementById("teleGridStatus");
      this.codeBypassBtn = document.getElementById("codeBypassBtn");
      this.bugContinueBtn = document.getElementById("bugContinueBtn");

      this.titleScreen = document.getElementById("titleScreen");
      this.endScreen = document.getElementById("endScreen");
      this.endStats = document.getElementById("endStats");
      this.gameOverScreen = document.getElementById("gameOverScreen");
      this.gameOverStats = document.getElementById("gameOverStats");
      this.startBtn = document.getElementById("startBtn");
      this.replayBtn = document.getElementById("replayBtn");
      this.retryBtn = document.getElementById("retryBtn");

      this._bannerTimer = null;
      this._onBypass = null;
      this._onContinue = null;

      this.codeBypassBtn.addEventListener("click", () => {
        if (this.codeBypassBtn.disabled) return;
        if (typeof this._onBypass === "function") this._onBypass();
        this.showPatchedState();
      });

      this.bugContinueBtn.addEventListener("click", () => {
        if (typeof this._onContinue === "function") this._onContinue();
      });
    }

    setMode(mode) {
      this.titleScreen.classList.toggle("hidden", mode !== "title");
      this.endScreen.classList.toggle("hidden", mode !== "ending");
      this.gameOverScreen.classList.toggle("hidden", mode !== "gameover");
      this.hud.classList.toggle("hidden", mode === "title" || mode === "ending" || mode === "gameover");
      if (mode !== "bug") {
        this.bugPanel.classList.add("hidden");
      }
    }

    updateHUD(state) {
      const isHulk = state.player.form === "hulk";
      this.charName.textContent = isHulk ? "HULK" : "BRUCE BANNER";
      this.charDot.classList.toggle("is-banner", !isHulk);
      this.actionHint.textContent = isHulk ? "Aim & Throw Stone" : "Hack / Unlock";
      this.lampsCount.textContent = `${state.lampsBroken} / ${state.level.lamps.length}`;
      this.objective.textContent = this.computeObjective(state);

      if (state.promptText) {
        this.promptBar.textContent = state.promptText;
        this.promptBar.classList.remove("hidden");
        this.promptBar.classList.toggle("is-warning", Boolean(state.promptWarning));
      } else {
        this.promptBar.classList.add("hidden");
      }
    }

    computeObjective(state) {
      const lv = state.level;
      if (lv.gate.coreInserted) return "Fortress Gate unlocked!";
      if (lv.tower.fixed) {
        if (!lv.lamps[3].broken || !lv.lamps[4].broken) {
          return "Time & shatter shielded Ward Lamps 4–5 as Hulk, then unlock the Gate as Banner";
        }
        return "Switch to Bruce Banner [T] and unlock the Final Gate [E]";
      }
      if (lv.tower.triggered) return "Banner: apply CODEBYPASS to shatter the barrier";
      if (!lv.lamps[0].broken || !lv.lamps[1].broken || !lv.lamps[2].broken) {
        return "Aim & shatter Ward Lamps 1–3 as Hulk (watch crystal shields)";
      }
      return "Switch to Bruce Banner [T] to solve the Sentinel Bug [E]";
    }

    showBanner(text, isAlert = false, durationMs = 3000) {
      this.systemBanner.textContent = text;
      this.systemBanner.classList.remove("hidden");
      this.systemBanner.classList.toggle("is-alert", isAlert);
      if (this._bannerTimer) clearTimeout(this._bannerTimer);
      if (durationMs > 0) {
        this._bannerTimer = setTimeout(() => {
          this.systemBanner.classList.add("hidden");
        }, durationMs);
      }
    }

    hideBanner() {
      if (this._bannerTimer) clearTimeout(this._bannerTimer);
      this.systemBanner.classList.add("hidden");
    }

    openBugPanel(onBypass, onContinue) {
      this._onBypass = onBypass;
      this._onContinue = onContinue;

      this.bugBadge.textContent = "SENTINEL LOCK · BANNER OVERRIDE";
      this.bugBadge.classList.remove("is-fixed");
      this.livePill.textContent = "LIVE: barrier.locked = true";
      this.livePill.classList.remove("is-fixed");

      this.bugLineHighlight.innerHTML =
        '03   barrier.locked = <span class="val-true" id="bugCodeVal">true</span>; <span class="cm">// &lt;-- TARGET LOCK ACTIVE</span>';
      this.teleTrackingVal.textContent = "true";
      this.teleTrackingVal.className = "tele-val is-true";
      this.teleGridStatus.textContent = "LOCKED — SHIELD ACTIVE";
      this.teleGridStatus.className = "tele-val is-true";

      this.codeBypassBtn.disabled = false;
      this.codeBypassBtn.style.opacity = "1";
      this.codeBypassBtn.style.cursor = "pointer";
      this.codeBypassBtn.textContent = "⚡ AUTO-FIX (TESTING)";
      this.codeBypassBtn.onclick = () => {
        if (window.GAMMA_BARRIER) window.GAMMA_BARRIER.locked = false;
      };
      this.bugContinueBtn.classList.add("hidden");
      this.bugPanel.classList.remove("hidden");

      console.log("%cHULK JS BUG: Focus on GAMMA_BARRIER.locked in js/ui.js or Console.", "color:#22c55e; font-weight:bold;");
      window.GAMMA_BARRIER = { locked: true };
      if (this._gammaPoll) clearInterval(this._gammaPoll);
      this._gammaPoll = setInterval(() => {
        if (window.GAMMA_BARRIER && window.GAMMA_BARRIER.locked === false) {
          clearInterval(this._gammaPoll);
          this._gammaPoll = null;
          console.log("%c✓ JS BUG FIXED — Gamma Gate unlocked!", "color:#5cf5a6; font-weight:bold;");
          if (this._onBypass) this._onBypass();
          this.showPatchedState();
        }
      }, 200);
      window.unlockGammaGate = (lockedVal) => {
        if (lockedVal === false) {
          window.GAMMA_BARRIER.locked = false;
          return "GAMMA GATE UNLOCKED";
        }
        console.warn("GAMMA_BARRIER.locked is still true!");
        return "STILL LOCKED";
      };
    }

    showPatchedState() {
      this.bugBadge.textContent = "PATCH APPLIED · SHIELD SHATTERED";
      this.bugBadge.classList.add("is-fixed");
      this.livePill.textContent = "LIVE: barrier.locked = false";
      this.livePill.classList.add("is-fixed");

      this.bugLineHighlight.innerHTML =
        '03   barrier.locked = <span class="val-false" id="bugCodeVal">false</span>; <span class="cm">// &lt;-- PATCHED BY BANNER</span>';
      this.teleTrackingVal.textContent = "false";
      this.teleTrackingVal.className = "tele-val is-false";
      this.teleGridStatus.textContent = "OFFLINE — BARRIER SHATTERED";
      this.teleGridStatus.className = "tele-val is-false";

      this.codeBypassBtn.disabled = true;
      this.codeBypassBtn.textContent = "CODEBYPASS APPLIED";
      this.bugContinueBtn.classList.remove("hidden");
    }

    showEnding(elapsedSec, lampsBroken, detections) {
      const mins = Math.floor(elapsedSec / 60);
      const secs = Math.floor(elapsedSec % 60).toString().padStart(2, "0");
      this.endStats.textContent =
        `TIME ${mins}:${secs}  ·  WARD LAMPS SHATTERED ${lampsBroken}/5  ·  ALERTS ${detections}`;
      this.setMode("ending");
    }

    showGameOver(elapsedSec, lampsBroken) {
      const mins = Math.floor(elapsedSec / 60);
      const secs = Math.floor(elapsedSec % 60).toString().padStart(2, "0");
      this.gameOverStats.textContent =
        `SURVIVED ${mins}:${secs}  ·  WARD LAMPS SHATTERED ${lampsBroken}/5`;
      this.setMode("gameover");
    }
  }

  global.SilentGamma = global.SilentGamma || {};
  global.SilentGamma.UI = new UIController();
})(window);
