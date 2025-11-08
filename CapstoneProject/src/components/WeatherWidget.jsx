/**
 * WeatherWidget component (JSX file)
 * - Props: { cityName }
 * - Renders temperature, humidity, and description.
 * - Uses `useWeather` hook for fetching and caching.
 */
import React from 'react';
import useWeather from '../hooks/useWeather';

/**
 * WeatherWidget displays current weather for a city.
 * @param {{cityName: string}} props
 */
export default function WeatherWidget({ cityName }) {
  const { data, loading, error } = useWeather(cityName);

  if (loading) return <div className="widget">Loading {cityName}...</div>;
  if (error)
    return (
      <div className="widget">
        <div className="city">{cityName}</div>
        <div className="small">Error: {error.message}</div>
      </div>
    );

  const { tempC, humidity, description } = data;
  return (
    <div className="widget" role="region" aria-label={`weather-${cityName}`}>
      <div className="city">{cityName}</div>
      <div>Temp: {tempC}°C</div>
      <div>Humidity: {humidity}%</div>
      <div className="small">{description}</div>
    </div>
  );
}
