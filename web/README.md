# Bird Expo Web Prototype

This folder contains the browser-runnable version of the Bird Expo interactive concept demo.

## Local Development

From this folder:

1. Install dependencies:

	npm install

2. Start the dev server:

	npm run dev -- --host

3. Open the local URL shown in terminal (usually http://localhost:5173/).

## Production Build Check

Run:

npm run build

The output is emitted to the dist folder.

## Notes

- The prototype UI is currently web-first and optimized to visually match a mobile-style viewport inside the demo.
- Tailwind configuration includes custom colors and animations used by the imported prototype component.
