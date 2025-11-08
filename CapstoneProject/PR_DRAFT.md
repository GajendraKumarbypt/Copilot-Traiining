# Draft Pull Request: feature-week8 → main

Summary
-------
- Add Weather Dashboard React demo with caching (localStorage TTL)
- Reusable component: `WeatherWidget({ cityName })`
- Hook: `useWeather` and small API client using `axios`
- Tests (Jest + RTL) with mocked network and coverage thresholds >=95%
- CI workflow to run lint + tests and CodeQL workflow for security analysis

Changelog
---------
- Created project scaffold under `CapstoneProject/`
- Implemented `src/components/WeatherWidget.js`, `src/hooks/useWeather.js`, `src/api/weatherApi.js`, and `src/utils/cache.js`
- Added tests in `src/__tests__/` and `jest.config.js` with strict coverage thresholds
- Added `.github/workflows/ci.yml` and `codeql.yml`

Test Coverage
-------------
All tests mock network and localStorage. Coverage report expected: >=95% enforced by `jest.config.js`.

Notes
-----
- The repository contains `.env.example` — add your API key to `.env` before running the app locally.
- CodeQL may surface issues; use the PR comments to trigger Copilot-style autofixes.
