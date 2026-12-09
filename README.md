## Overview

Simple Weather App provides users with real-time weather information, allowing them to stay updated on current weather conditions. The application is developed using modern web technologies, making it responsive and user-friendly.

## Build with:

- **TypeScript**: A superset of JavaScript that adds static typing to the language.
- **Material-UI (MUI)**: A popular React UI framework for building responsive and attractive user interfaces.
- **Vite**: Fast dev server and build tool.
- **Emotion** (via MUI `styled`): CSS-in-JS styling.
- **React Hooks**: Leveraging the power of functional components and hooks for state management and side effects.
- **eslint**: A pluggable and configurable linter tool for identifying and fixing problems in JavaScript code.
- Weather data: [Open-Meteo](https://open-meteo.com) (forecast and city search, no API key needed); reverse geocoding by [BigDataCloud](https://www.bigdatacloud.com)
- **axios**: A promise-based HTTP client for making requests to external APIs.

## Getting Started

Requires Node 18+ and yarn. No API keys are needed for the weather data.

```bash
git clone https://github.com/sergeytkachukk/web-weather-app.git
cd web-weather-app
yarn
yarn dev
```

The app is available at http://localhost:3000

Scripts: `yarn build`, `yarn typecheck`, `yarn lint`, `yarn format`.
