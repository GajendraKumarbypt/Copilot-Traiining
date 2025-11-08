/**
 * Tests for WeatherWidget and cache/hook behavior.
 * All network calls are mocked.
 */
import React from 'react';
import { render, screen, waitFor, within } from '@testing-library/react';
import WeatherWidget from '../components/WeatherWidget.jsx';
import weatherApi from '../api/weatherApi';
import * as cache from '../utils/cache';

jest.mock('../api/weatherApi');

describe('WeatherWidget', () => {
  beforeEach(() => {
    jest.resetAllMocks();
    // clear localStorage
    localStorage.clear();
    process.env.REACT_APP_WEATHER_API_KEY = 'test-key';
  });

  test('renders loading then data from api and writes cache', async () => {
    const mockData = {
      main: { temp: 300.15, humidity: 50 },
      weather: [{ description: 'clear sky' }]
    };
    weatherApi.getWeatherByCity.mockResolvedValue(mockData);

    render(<WeatherWidget cityName="TestCity" />);
    expect(screen.getByText(/Loading TestCity/i)).toBeInTheDocument();

    await waitFor(() => expect(weatherApi.getWeatherByCity).toHaveBeenCalledWith('TestCity'));

    expect(screen.getByText(/Temp:/i)).toBeInTheDocument();
    expect(screen.getByText(/Humidity:/i)).toBeInTheDocument();

    // cache should be written
    const cached = cache.readCache('TestCity');
    expect(cached).not.toBeNull();
    expect(cached.humidity).toBe(50);
  });

  test('reads from cache and does not call API', async () => {
    const cachedValue = { tempC: 27, humidity: 30, description: 'cached' };
    cache.writeCache('CachedCity', cachedValue);

    render(<WeatherWidget cityName="CachedCity" />);

    await waitFor(() => screen.getByText(/Temp:/i));

  // find the widget region and assert the description is present
  const region = screen.getByRole('region', { name: /weather-CachedCity/i });
  expect(within(region).getByText(/\bcached\b/i)).toBeInTheDocument();
    expect(weatherApi.getWeatherByCity).not.toHaveBeenCalled();
  });

  test('shows error if API throws and no cache', async () => {
    weatherApi.getWeatherByCity.mockRejectedValue(new Error('network fail'));
    render(<WeatherWidget cityName="BadCity" />);

    await waitFor(() => screen.getByText(/Error/i));
    expect(screen.getByText(/network fail/i)).toBeInTheDocument();
  });
});
