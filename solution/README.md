# Marvel Web Escape — Step-by-Step Code Fix Guide (For Beginners)

Welcome! Every game in **Marvel Web Escape** has a real bug hidden in its code:
- **Games 1–4**: **HTML** Bugs (fix an HTML attribute)
- **Games 5–8**: **CSS** Bugs (fix a CSS style property)
- **Games 9–10**: **JavaScript (JS)** Bugs (fix a JS lock variable)

You can solve each bug in **two ways**:
1. **Method A — Edit the Code File** (recommended if you want to change the actual line of code in your editor!)
2. **Method B — Fix Live in Browser DevTools** (`F12`, without editing any file)

---

## How to Edit a Line of Code (Method A — Even If You've Never Coded Before!)
1. Open the file listed for that game (for example, `spiderman/index.html`) in VS Code, Notepad, or any text editor.
2. Press **`Ctrl + G`** (Go to Line) and type the **Line Number**, or press **`Ctrl + F`** (Find) and search for the **Element ID** (like `web-beam`).
3. Change **only the highlighted part** from **Before** to **After**.
4. Press **`Ctrl + S`** to save the file.
5. Go back to your browser and press **`F5`** (Refresh) — or if the game is already running, the bug is now fixed!

## How to Fix Live in Browser DevTools (Method B)
1. When the Bug Window appears, press **`F12`** on your keyboard (or **Right-click** anywhere on the page → click **Inspect**).
2. Depending on the bug type:
   - **HTML Bugs (Games 1–4):** Click the **Elements** tab, press **`Ctrl + F`** to find the ID (e.g. `ring-seal`), double-click the broken attribute, type the fixed value, and press **`Enter`**.
   - **CSS Bugs (Games 5–8):** Click the **Elements** tab, click the element ID (e.g. `capShieldBeacon`), look at the **Styles** panel on the right (`element.style { ... }`), and change the broken CSS value.
   - **JS Bugs (Games 9–10):** Click the **Console** tab, type the JS fix, and press **`Enter`**.

---

## All 10 Games — Exact File, Line, Before & After

### 1. Spider-Man (HTML Bug)
- **File:** `spiderman/index.html`
- **Line:** `1345`
- **Why it's broken:** The web-shooter targeting beam `#web-beam` has `data-web-lock="locked"`, which keeps the safety lock on.
- **Method A (Edit the File):**
  - Open `spiderman/index.html` and go to line `1345`.
  - **Before:**
    ```html
    <div id="web-beam" class="web-beam" data-web-lock="locked"></div>
    ```
  - **After:**
    ```html
    <div id="web-beam" class="web-beam" data-web-lock="unlocked"></div>
    ```
  - Save (`Ctrl + S`) and refresh (`F5`).
- **Method B (DevTools Elements):** Press `F12` → **Elements** → find `#web-beam` → double-click `"locked"` and change it to `unlocked`.

---

### 2. Shang-Chi (HTML Bug)
- **File:** `sangchi/index.html`
- **Line:** `2631`
- **Why it's broken:** The Ten Rings seal `#ring-seal` has `data-harmony="broken"`, blocking the rings from shattering the lantern bulb.
- **Method A (Edit the File):**
  - Open `sangchi/index.html` and go to line `2631`.
  - **Before:**
    ```html
    <div id="ring-seal" data-harmony="broken" ...>
    ```
  - **After:**
    ```html
    <div id="ring-seal" data-harmony="aligned" ...>
    ```
  - Save (`Ctrl + S`) and refresh (`F5`).
- **Method B (DevTools Elements):** Press `F12` → **Elements** → find `#ring-seal` → double-click `"broken"` and change it to `aligned`.

---

### 3. Loki (HTML Bug)
- **File:** `Loki-Game/index.html`
- **Line:** `2838`
- **Why it's broken:** The TVA timeline node `#tva-timeline-node` has `data-branch="corrupted"`, keeping the Tesseract vault locked.
- **Method A (Edit the File):**
  - Open `Loki-Game/index.html` and go to line `2838`.
  - **Before:**
    ```html
    <div id="tva-timeline-node" data-branch="corrupted" ...>
    ```
  - **After:**
    ```html
    <div id="tva-timeline-node" data-branch="sacred" ...>
    ```
  - Save (`Ctrl + S`) and refresh (`F5`).
- **Method B (DevTools Elements):** Press `F12` → **Elements** → find `#tva-timeline-node` → double-click `"corrupted"` and change it to `sacred`.

---

### 4. Thor (HTML Bug)
- **File:** `thor/index.html`
- **Line:** `2259`
- **Why it's broken:** The Bifrost gate `#bifrostWard` has `data-bifrost="blocked"`, stopping Thor's Thunder from channeling.
- **Method A (Edit the File):**
  - Open `thor/index.html` and go to line `2259`.
  - **Before:**
    ```html
    <div id="bifrostWard" class="bifrost-ward" data-bifrost="blocked" ...></div>
    ```
  - **After:**
    ```html
    <div id="bifrostWard" class="bifrost-ward" data-bifrost="open" ...></div>
    ```
  - Save (`Ctrl + S`) and refresh (`F5`).
- **Method B (DevTools Elements):** Press `F12` → **Elements** → find `#bifrostWard` → double-click `"blocked"` and change it to `open`.

---

### 5. Captain America (CSS Bug)
- **File:** `captain-america-safe-passage/index.html`
- **Line:** `110`
- **Why it's broken:** The Vibranium escort beacon `#capShieldBeacon` has CSS `opacity: 0;`, making it invisible.
- **Method A (Edit the File):**
  - Open `captain-america-safe-passage/index.html` and go to line `110`.
  - **Before:**
    ```html
    <div id="capShieldBeacon" style="opacity: 0; ...">
    ```
  - **After:**
    ```html
    <div id="capShieldBeacon" style="opacity: 1; ...">
    ```
  - Save (`Ctrl + S`) and refresh (`F5`).
- **Method B (DevTools Styles):** Press `F12` → **Elements** → click `#capShieldBeacon` → in **Styles** (`element.style`), change `opacity: 0` to `opacity: 1`.

---

### 6. Ant-Man (CSS Bug)
- **File:** `antman/index.html`
- **Line:** `3231`
- **Why it's broken:** The Pym Quantum Regulator `#pymQuantumGate` has CSS `display: none;`, turning it off completely.
- **Method A (Edit the File):**
  - Open `antman/index.html` and go to line `3231`.
  - **Before:**
    ```html
    <div id="pymQuantumGate" style="display: none; ...">
    ```
  - **After:**
    ```html
    <div id="pymQuantumGate" style="display: block; ...">
    ```
  - Save (`Ctrl + S`) and refresh (`F5`).
- **Method B (DevTools Styles):** Press `F12` → **Elements** → click `#pymQuantumGate` → in **Styles** (`element.style`), change `display: none` to `display: block`.

---

### 7. Black Widow (CSS Bug)
- **File:** `black-widow-dead-frequency/index.html`
- **Line:** `2837`
- **Why it's broken:** The stealth signal `#widowSignalLock` has CSS `visibility: hidden;`, hiding the exfiltration relay.
- **Method A (Edit the File):**
  - Open `black-widow-dead-frequency/index.html` and go to line `2837`.
  - **Before:**
    ```html
    <div id="widowSignalLock" style="visibility: hidden; ...">
    ```
  - **After:**
    ```html
    <div id="widowSignalLock" style="visibility: visible; ...">
    ```
  - Save (`Ctrl + S`) and refresh (`F5`).
- **Method B (DevTools Styles):** Press `F12` → **Elements** → click `#widowSignalLock` → in **Styles** (`element.style`), change `visibility: hidden` to `visibility: visible`.

---

### 8. Doctor Strange (CSS Bug)
- **File:** `strange/index.html`
- **Line:** `1955`
- **Why it's broken:** The Eye of Agamotto seal `#agamottoSeal` has CSS `opacity: 0;`, concealing the Sanctum seal.
- **Screenshot:** `screenshots/08_strange_bug.png`
- **Method A (Edit the File):**
  - Open `strange/index.html` and go to line `1955`.
  - **Before:**
    ```html
    <div id="agamottoSeal" style="opacity: 0; ...">
    ```
  - **After:**
    ```html
    <div id="agamottoSeal" style="opacity: 1; ...">
    ```
  - Save (`Ctrl + S`) and refresh (`F5`).
- **Method B (DevTools Styles):** Press `F12` → **Elements** → click `#agamottoSeal` → in **Styles** (`element.style`), change `opacity: 0` to `opacity: 1`.

---

### 9. Hulk (JavaScript Bug)
- **File:** `hulk webescape/js/ui.js`
- **Line:** `130`
- **Why it's broken:** In JavaScript, `window.GAMMA_BARRIER = { locked: true };` keeps the Ward Barrier locked.
- **Method A (Edit the File):**
  - Open `hulk webescape/js/ui.js` and go to line `130`.
  - **Before:**
    ```js
    window.GAMMA_BARRIER = { locked: true };
    ```
  - **After:**
    ```js
    window.GAMMA_BARRIER = { locked: false };
    ```
  - Save (`Ctrl + S`) and refresh (`F5`).
- **Method B (DevTools Console):** Press `F12` → **Console** → type `GAMMA_BARRIER.locked = false` and press `Enter`.

---

### 10. Doctor Doom (JavaScript Bug)
- **File:** `doom/index.html`
- **Line:** `721`
- **Why it's broken:** Even after destroying all 3 dimensional anchors, `window.DOOM_CORE = { locked: true };` keeps Doom's failsafe active.
- **Method A (Edit the File):**
  - Open `doom/index.html` and go to line `721`.
  - **Before:**
    ```js
    window.DOOM_CORE = { locked: true };
    ```
  - **After:**
    ```js
    window.DOOM_CORE = { locked: false };
    ```
  - Save (`Ctrl + S`) and refresh (`F5`).
- **Method B (DevTools Console):** Press `F12` → **Console** → type `DOOM_CORE.locked = false` and press `Enter`.

---

> Visual guide: open `solution/index.html` in your browser.
