To begin our work on **Bird Expo**, we have generated a fully interactive **Visual Prototype & Technical Architecture Specification**.

This includes:

1. **Interactive Mobile App Sandbox (Right Panel):** A simulated smartphone where you can run, click, and experience the static version of your React Native app. You can play actual synthetic bird calls, drop pins on the interactive map, toggle stars/spotted lists, customize bird photos, and simulate Photo and Audio ID uploads.
2. **Developer Architecture & Code Specs (Left Panel):** A fully comprehensive technical blueprint mapped directly to React Native and Expo Go APIs. This details the exact library imports, directory structures, and API request schemas you will need when you are ready to wire up the real APIs (like BirdNET-Go and Google Cloud Vision).

Let's explore the specification and interface below:

Bird Expo Prototype & Spec

May 22, 6:00 PM

### Summary of the Design & Spec:

Here is an architectural map of how the different views are structured in the interactive canvas, which perfectly mirrors a scalable production setup for React Native with Expo Go:

1. **Home/Main Screen:**
  - **Custom Dynamic Section:** Automatically scans state to determine if any bird has been spotted or starred. If so, it renders them under a dedicated **My Sightings & Stars** section.
  - **Popular Birds:** Standard cards with custom photo override buttons that let you insert web URLs (e.g. mock custom camera roll/captures) which save directly into state.
  - **Mini GPS Sighting Map:** A live visual preview showing interactive clusters of pins. Tapping it switches to the dedicated fullscreen map.
2. **Map Screen:**
  - **Habitat Likelihood Zones:** Transparent overlays indicating where specific bird species are logically found.
  - **Drop Sighting Pins:** Fully interactive! Toggle on **Drop Sighting Pin** and tap anywhere on the canvas map to create a custom user sighting.
3. **Bird Detail Screen:**
  - **Acoustic Synthesizer (Web Audio API):** Plays custom generated acoustic profiles matching each bird species (Northern Cardinal, Robin, Blue Jay, Bald Eagle, and Mourning Dove) dynamically in your browser!
  - **Comprehensive Details:** Display habitat descriptions, vocalization patterns, and customized map indicators.
4. **Identify Widgets:**
  - **Acoustic ID (BirdNET-Go Simulation):** Click to record a 3-second sample with real-time waveform CSS styling. Calculates high-confidence match breakdowns with options to drop pins on map discovery coordinates.
  - **Photo ID (GCV Simulation):** Select standard species thumbnails and run a simulated Google Vision label extraction that breaks down objects.
5. **User Account:**
  - Tracks statistics (Total species spotted, total stars, and plotted sightings). Provides administrative troubleshooting features to clear pins or reset configurations back to initial states.
