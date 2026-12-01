(function (global) {
  "use strict";

  const MANIFEST = {
    bgFortress: "assets/bg_fortress.jpg",
    bgMidground: "assets/bg_midground.png",
    tileGround: "assets/tile_ground.png",
    lampIntact: "assets/prop_lamp_intact.png",
    lampBroken: "assets/prop_lamp_broken.png",
    tower: "assets/prop_tower.png",
    gate: "assets/prop_gate.png",
    core: "assets/prop_core.png",
    bannerSheet: "assets/banner_sheet.png",
    hulkSheet: "assets/hulk_sheet.png",
    projBoulderStone: "assets/proj_boulder_stone.png"
  };

  class AssetStore {
    constructor() {
      this.images = {};
      this.status = {};
      this.total = Object.keys(MANIFEST).length;
      this.settled = 0;
      this.ready = false;
    }

    loadAll(onProgress) {
      return new Promise((resolve) => {
        const keys = Object.keys(MANIFEST);
        const finishOne = (key, ok) => {
          this.status[key] = ok ? "ok" : "fallback";
          this.settled += 1;
          if (typeof onProgress === "function") {
            onProgress(this.settled / this.total, key, ok);
          }
          if (this.settled >= this.total) {
            this.ready = true;
            resolve(this);
          }
        };

        keys.forEach((key) => {
          try {
            const img = new Image();
            let done = false;
            const guard = setTimeout(() => {
              if (!done) {
                done = true;
                finishOne(key, false);
              }
            }, 3500);

            img.onload = () => {
              if (done) return;
              done = true;
              clearTimeout(guard);
              this.images[key] = img;
              finishOne(key, img.naturalWidth > 0);
            };

            img.onerror = () => {
              if (done) return;
              done = true;
              clearTimeout(guard);
              finishOne(key, false);
            };

            img.src = MANIFEST[key];
          } catch (_err) {
            finishOne(key, false);
          }
        });
      });
    }

    get(key) {
      const img = this.images[key];
      if (img && img.complete && img.naturalWidth > 0) {
        return img;
      }
      return null;
    }
  }

  global.SilentGamma = global.SilentGamma || {};
  global.SilentGamma.Assets = new AssetStore();
})(window);
