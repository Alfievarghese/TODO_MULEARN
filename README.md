# ⚡ TaskFlow // Cyberpunk Task Manager

TaskFlow is a highly creative, retro-futuristic task management application built using **React.js** and **Vite**. Deployed as a submission for the Mulearn Task A (`#cl-react-todo`), it rejects standard generic layouts in favor of an immersive sci-fi console design.

## 🚀 Key Features

- **Decoupled Data Nodes**: Every task is rendered as a standalone node container, utilizing `framer-motion` for fluid exit and layout transitions.
- **Dynamic Priority Telemetry**: Task card notch accents and glows automatically update based on task urgency:
  - 🔴 **Crimson/Rose** for High Priority
  - 🟠 **Orange/Amber** for Medium Priority
  - 🔵 **Cyan/Hologram** for Low Priority
  - 🟢 **Neon Green** when marked complete
- **Real-Time HUD Statistics**: An interactive dashboard displays complete task ratios using a custom-styled tech bracket progress circle.
- **Advanced Query Filters**: Supports live keyword queries, category filters (Work, Personal, Shopping, Fitness, Ideas), priority filtering, and sorting matrices (Newest, Oldest, Priority level).
- **Celebration.exe**: Delightful high-velocity particles and canvas confetti celebrations fire upon milestone completions.
- **Data Retention**: Tasks automatically sync with the browser's `localStorage` for cross-session data persistence.

---

## 🛠️ Tech Stack & Dependencies

- **Core**: React.js 19 (Hooks: `useState`, `useEffect`, Custom localState)
- **Bundler**: Vite 8
- **Transitions**: `framer-motion`
- **Celebratory Elements**: `canvas-confetti`
- **Iconographies**: `lucide-react`
- **Typography Fonts**:
  - Headings: `Space Grotesk` (Display typography)
  - Body: `Plus Jakarta Sans` (Readability)
  - Technical Stats & Badges: `Space Mono` (Monospace console values)

---

## 🎨 Creative Aesthetics

This application features custom UI rules built from scratch using Vanilla CSS:
1. **Tech Grid Backdrop**: Implements a CSS linear-gradient blueprint mesh background.
2. **Crosshair Checkbox**: Toggles show custom glowing target lines instead of standard browser checkmarks.
3. **Double-Border Cyber Buttons**: Interactive command actions that slide fill, elevate, and glow on hover.

---

## ⚙️ Installation & Execution

To run the telemetry dashboard locally:

### 1. Install dependencies
```bash
npm install
```

### 2. Launch Local Dev Server
```bash
npm run dev
```
Navigate to `http://localhost:5173/` in your web browser.

### 3. Production Compilation
```bash
npm run build
```
Generates optimized static assets inside the `/dist` directory.
