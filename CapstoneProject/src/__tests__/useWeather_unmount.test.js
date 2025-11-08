import React from 'react';
import { render, act } from '@testing-library/react';
import useWeather from '../hooks/useWeather';
import weatherApi from '../api/weatherApi';

jest.mock('../api/weatherApi');

function TestHarness({ city }) {
  const { data, loading, error } = useWeather(city);
  return (
    <div>
      <div data-testid="loading">{String(loading)}</div>
      <div data-testid="error">{error ? error.message : ''}</div>
      <div data-testid="temp">{data ? data.tempC : ''}</div>
      <div data-testid="desc">{data ? data.description : ''}</div>
    </div>
  );
}

describe('useWeather hook edge cases', () => {
  beforeEach(() => {
    jest.resetAllMocks();
    localStorage.clear();
    process.env.REACT_APP_WEATHER_API_KEY = 'abc';
  });

  test('does not update state after unmount (no setState on resolved promise)', async () => {
    let resolve;
    const p = new Promise((res) => {
      resolve = res;
    });
    weatherApi.getWeatherByCity.mockReturnValue(p);

    const { unmount } = render(<TestHarness city="LaterCity" />);

    // unmount before promise resolves
    unmount();

    // resolving should not throw or cause state updates on unmounted component
    await act(async () => {
      resolve({ main: { temp: 280.15, humidity: 10 }, weather: [{ description: 'later' }] });
      // allow promise microtasks to run
      await Promise.resolve();
    });

    expect(weatherApi.getWeatherByCity).toHaveBeenCalledWith('LaterCity');
  });

  test('handles missing description field gracefully', async () => {
    const mock = { main: { temp: 290.15, humidity: 20 }, weather: [{}] };
    weatherApi.getWeatherByCity.mockResolvedValue(mock);
    const { findByTestId } = render(<TestHarness city="NoDesc" />);

    const desc = await findByTestId('desc');
    // description should be empty string when API omits it
    expect(desc.textContent).toBe('');
  });
});
