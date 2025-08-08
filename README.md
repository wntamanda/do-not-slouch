# Do Not Slouch – Electron App

A fun and minimal posture reminder app built with ElectronJS.  
Currently tested only on **macOS**.

## Features

- Native OS notifications (uses Electron's built-in Notification API)
- Adjustable reminder interval
- Persists settings across sessions

## Getting Started

1. Clone the repo
2. Install dependencies: 
   ```bash
   npm install
   ```
3. Start the app:
   ```bash
   npm run start
   ```

## Build (macOS only)

To create a packaged app:
   ```bash
   npm run build
   ```
This builds a macOS `.app` version using `electron-packager`.
