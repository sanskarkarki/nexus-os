# Nexus OS

A browser-based desktop environment built with Next.js, React, TypeScript, and
react-rnd. The MVP includes draggable/resizable windows, a dock, app launcher,
terminal simulator, file explorer, text editor, and settings panel.

## Requirements

- Node.js 20.9+
- npm

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
npm start
```

## MVP capabilities

- Open, focus, minimize, maximize, restore, and close app windows.
- Drag and resize windows.
- Launch apps from the dock or application launcher.
- Terminal with a small set of simulated commands (`help`, `date`, `whoami`,
  `ls`, `clear`, `echo`).
- File explorer with sample files.
- Text editor with editable local state and download.
- Settings for wallpaper theme and accent color.

## Architecture

- `app/page.tsx`: application entry point.
- `app/desktop.tsx`: client-side desktop state and window management.
- `app/globals.css`: desktop, window, dock, and responsive styling.

The terminal and file explorer are simulated browser experiences. They do not
execute operating-system commands or access the host filesystem. File edits
are held in browser memory and are not persisted to a backend.

## License

MIT. See [LICENSE](./LICENSE).
