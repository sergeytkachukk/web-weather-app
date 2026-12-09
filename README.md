## Overview

Simple Weather App provides users with real-time weather information, allowing them to stay updated on current weather conditions. The application is developed using modern web technologies, making it responsive and user-friendly.

## Build with:

- **TypeScript**: A superset of JavaScript that adds static typing to the language.
- **Tailwind CSS**: Utility-first styling with design tokens (CSS variables) and light/dark themes.
- **Headless UI** and **lucide-react**: Accessible combobox and icons.
- **TanStack Query**: Data fetching, caching and request cancellation.
- **Vite**: Fast dev server and build tool.
- **React Hooks**: Leveraging the power of functional components and hooks for state management and side effects.
- **eslint**: A pluggable and configurable linter tool for identifying and fixing problems in JavaScript code.
- Weather data: [Open-Meteo](https://open-meteo.com) (forecast and city search, no API key needed); reverse geocoding by [BigDataCloud](https://www.bigdatacloud.com)
- **axios**: A promise-based HTTP client for making requests to external APIs.

## Features

- Current weather for your location or any searched city (autocomplete)
- Next 24 hours (chart + hourly strip) and a 7-day forecast
- Sky-tinted background that follows the weather and time of day
- °C/°F (metric/imperial) switch, light/dark/system theme
- Log in (Firebase) to save favorite cities

## Getting Started

Requires Node 18+ and yarn. No API keys are needed for the weather data.

```bash
git clone https://github.com/sergeytkachukk/web-weather-app.git
cd web-weather-app
yarn
yarn dev
```

The app is available at http://localhost:3000

Scripts: `yarn build`, `yarn typecheck`, `yarn lint`, `yarn test` (Vitest + Testing Library), `yarn format`.

CI (GitHub Actions) runs typecheck, lint, tests and the build on every pull request. Firebase and the weather-effects engine are loaded lazily, so the first paint does not wait for them.
