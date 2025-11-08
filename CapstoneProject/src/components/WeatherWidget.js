// Re-export the JSX implementation so bundlers which prefer
// `.js` resolution still work. This file intentionally contains
// no JSX to avoid loader errors when modules are scanned.
export { default } from './WeatherWidget.jsx';
