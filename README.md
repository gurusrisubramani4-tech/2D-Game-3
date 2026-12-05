# G0470 — Cyber Maze (Expanded Project)

A modular, browser-playable 2D HTML5 Canvas stealth maze game.

## Run in VS Code
1. Extract `G0470_Cyber_Maze_Pro.zip`.
2. Open the extracted folder in Visual Studio Code.
3. Open `index.html` with **Live Server**.
4. Do not open the HTML through `file://` because this project uses JavaScript modules.

## Controls
- Move: `W A S D` or arrow keys
- Mobile: on-screen directional controls
- Restart: **RESTART LEVEL**

## Gameplay
- Two playable levels with different patrol patterns.
- Collect the green data core, then reach the violet exit.
- Avoid pink detection programs.
- Score, timer, alert status, restart, win/lose overlays.
- Procedural sound effects using Web Audio API.

## Project structure
- `assets/` — icons, optional images and audio asset notes
- `css/` — base, layout, component and responsive styles
- `js/core/` — game controller and canvas renderer
- `js/entities/` — player and detection AI classes
- `js/levels/` — level layouts and patrol routes
- `js/systems/` — input, collision, timer, audio and drawing utilities
- `js/ui/` — HUD and overlay management
- `index.html` — entry point

No npm install or build step is required.
