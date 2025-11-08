/**
 * useWeather hook
 * - Fetches weather via weatherApi
 * - Uses cache utility for TTL-based caching
 */
import { useEffect, useState } from 'react';
import weatherApi from '../api/weatherApi';
import { readCache, writeCache } from '../utils/cache';

export default function useWeather(cityName) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    async function load() {
      // Use local temporaries and perform state updates once while
      // checking mounted to reduce repeated branching and avoid
      // updating state on unmounted components.
      setLoading(true);
      setError(null);
      let localData = null;
      let localError = null;
      try {
        const cached = readCache(cityName);
        if (cached) {
          localData = cached;
        } else {
          const raw = await weatherApi.getWeatherByCity(cityName);
          localData = {
            tempC: Math.round(raw.main.temp - 273.15),
            humidity: raw.main.humidity,
            description: raw.weather[0].description || ''
          };
          writeCache(cityName, localData);
        }
      } catch (err) {
        localError = err;
      } finally {
        if (mounted) {
          if (localError) setError(localError);
          if (localData) setData(localData);
          setLoading(false);
        }
      }
    }
    load();
    return () => {
      mounted = false;
    };
  }, [cityName]);

  return { data, loading, error };
}
