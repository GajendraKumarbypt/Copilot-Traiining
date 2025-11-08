## Weather Dashboard — CapstoneProject

This project is a focused frontend demo: a small React app that fetches weather data and caches it locally.

Highlights:
- WeatherWidget reusable component: `WeatherWidget({ cityName })`
- Uses environment variable `REACT_APP_WEATHER_API_KEY` (see `.env.example`)
- Client-side TTL cache using `localStorage`
- Tests with Jest + React Testing Library (mocked network) and >=95% coverage enforced
- CI workflow for lint + tests + coverage, and CodeQL for security analysis

See `./docs` and `.github/workflows` for CI details.

Setup (Windows PowerShell):

1. Install dependencies:

```powershell
cd CapstoneProject; npm install
```

2. Run tests with coverage:

```powershell
npm run test:ci
```

3. Linting:

```powershell
npm run lint
```

Add your API key to `.env` (not committed):

```powershell
copy .env.example .env
# edit .env and paste your key
```
