## Final Cut Air (Expo + React Native)

Lightweight, Apple-style video and photo editor scaffold. Runs on Windows dev environment with Expo and previews on iPhone/iPad via Expo Go.

### Requirements
- Node 18+
- Expo CLI (`npm i -g expo`)
- iOS device with Expo Go app installed

### Getting Started
1. Install deps:
   ```bash
   npm install
   ```
2. Start:
   ```bash
   npm run start
   ```
3. In the Expo dev tools, scan the QR code with your iPhone (Expo Go).

### Features (Scaffolded)
- Apple-like theming, dark/light mode
- Tabs: Projects, Library, Editor, Photo, Settings
- Media Library grid with Photos permission prompt
- Editor layout skeleton: toolbar, canvas, timeline, inspector
- Photo editor stub with open/apply actions
- Project store with basic create/open and autosave placeholder

### Notes
- Export, advanced video processing, real-time effects, and parity transitions require native modules (consider future Bare workflow and modules like ffmpeg-kit).
- Icons/assets are placeholders — add your own under `assets/` and link in `app.json`.

### Scripts
- `npm start` — launches Expo Dev Server
- `npm run ios` — opens iOS simulator (macOS only)
- `npm run web` — runs web preview

### Project Structure
- `app/` — navigation and screens (Expo Router)
- `src/components/` — UI components
- `src/store/` — app state with Zustand
- `src/theme/` — theming and system bar control
- `src/utils/` — helpers (e.g., `nanoid`)


