# Butterfly Timer - Desktop

This project is a small desktop wrapper around the `index.html` timer using Electron.

Getting started (Windows)

1. Install Node.js (16+ recommended).
2. Open PowerShell in the project folder `d:\timer`.
3. Install dependencies and run:

```powershell
npm install
npm start
```

Packaging (optional)

```powershell
npm run package
```

Notes
- The app loads `index.html` from the project root. Keep the `assets/` folder with images and the `pixel-frame.svg` next to it.
- If you want native notifications or file access, I can expose safe APIs via `preload.js`.
