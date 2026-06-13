# QR Wave — React Chrome Extension

## Quick Start (Local Dev)

### Prerequisites
- Node.js 18+ installed → https://nodejs.org
- Google Chrome browser

---

### Step 1 — Install dependencies
```bash
npm install
```

### Step 2 — Run locally in browser
```bash
npm run dev
```
Opens automatically at **http://localhost:3000/popup.html**

> The QR generator, colors, download, Edit QR, Sign In, and Scan Insights all work in the browser.  
> The auto tab-URL detection only works inside Chrome as an extension.

---

### Step 3 — Build for Chrome extension
```bash
npm run build
```
This creates/updates the `dist/` folder.

### Step 4 — Load in Chrome
1. Open Chrome → go to `chrome://extensions`
2. Enable **Developer Mode** (toggle, top right)
3. Click **Load unpacked**
4. Select the `dist/` folder inside this project
5. Click the QR Wave icon in your Chrome toolbar

---

### Step 5 — Making changes (dev workflow)
```bash
# Edit files in src/
# → src/App.jsx     (all UI + logic)
# → src/index.css   (all styles)

# After changes, rebuild:
npm run build

# Then in chrome://extensions → click the refresh icon on QR Wave
```

---

## Project Structure
```
qrwave-react/
├── popup.html          ← Entry HTML (loaded by Chrome + Vite dev server)
├── vite.config.js      ← Build config
├── package.json        ← Dependencies
├── src/
│   ├── main.jsx        ← React entry point
│   ├── App.jsx         ← Main component (all UI + state)
│   └── index.css       ← All styles
└── dist/               ← Built output (load THIS in Chrome)
    ├── manifest.json
    ├── background.js
    ├── popup.html
    ├── icons/
    └── assets/
```

## Key npm scripts
| Command | What it does |
|---------|-------------|
| `npm run dev` | Start dev server at localhost:3000 |
| `npm run build` | Build to dist/ for Chrome |
| `npm run preview` | Preview the built version locally |
