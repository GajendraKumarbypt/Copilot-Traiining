/**
 * App.js — lightweight shell demonstrating WeatherWidget usage.
 */
import React from 'react';
import WeatherWidget from './components/WeatherWidget';
import './App.css';

export default function App() {
  return (
    <div className="app-root">
      <h1>Weather Dashboard</h1>
      <p>Enter a city below or use the sample widget</p>
      <div className="widgets">
        <WeatherWidget cityName="Ahmedabad" />
      </div>
    </div>
  );
}
