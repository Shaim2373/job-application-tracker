# Atmos — Weather Dashboard

A responsive, accessible weather dashboard built with React, TypeScript and Vite. It uses the free Open-Meteo APIs; no API key or account is required.

## Features
- Search cities and locations with geocoding results.
- Current temperature, feels-like temperature, humidity, wind and precipitation.
- Seven-day forecast with weather conditions and daily high/low temperatures.
- Sunrise, sunset and location coordinates.
- Celsius/Fahrenheit toggle and manual refresh.
- Loading, empty-result and error states.
- Responsive layout for mobile, tablet and desktop.

## Run locally
```bash
npm install
npm run dev
```

Create a production build with `npm run build`.

## Data sources
- [Open-Meteo Forecast API](https://open-meteo.com/en/docs)
- [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api)

## Notes
Weather data requires an internet connection. Forecast availability and accuracy depend on the upstream Open-Meteo service.
