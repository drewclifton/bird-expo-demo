# Bird Expo Demo

This repository is an early prototype workspace for Bird Expo.

What is here today:

- A browser-based demo in `web/` built with Vite, React, and Tailwind-era styling utilities.
- A large prototype/spec source file in `bird_expo_prototype_spec.tsx` that documents and mirrors the UI concept.
- A concept note in `concept.md` describing the product direction.

What this is not yet:

- Not a production application.
- Not an Expo Go or React Native app yet.
- Not connected to real bird-identification, mapping, storage, or account services.

## Current Demo Scope

The runnable app in `web/` is a high-fidelity interactive mock. Based on the current code, it includes:

- A bird catalog with seeded mock species data.
- Starred and spotted state toggles.
- A simulated sightings map with filters, habitat zones, and manual pin placement.
- Bird detail views with synthesized bird-call playback using the Web Audio API.
- Simulated audio ID and photo ID flows.
- Mock account/admin-style controls for resetting or clearing demo state.

Most data is local in-memory state inside the React app. Refreshing the page resets the demo.

## Project Layout

```text
.
├── README.md
├── bird_expo_prototype_spec.tsx
├── concept.md
└── web/
    ├── package.json
    ├── src/
    └── public/
```

## Running The Demo

The only runnable application in this repository is the web prototype.

```bash
cd web
npm install
npm run dev -- --host
```

Then open the local URL printed by Vite, usually `http://localhost:5173`.

## Build Check

```bash
cd web
npm run build
```

## Tech Stack

- React 19
- Vite 8
- Tailwind CSS
- Lucide React icons

## Honest Status

This repo is best understood as a concept demo and implementation sketch, not a finished product. It is useful for validating interaction ideas, UI direction, and future architecture, but it still needs real backend/API integration, durable state, device-native features, and an actual Expo/React Native application structure.