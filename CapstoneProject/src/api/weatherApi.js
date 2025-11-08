/**
 * Small API client for OpenWeatherMap
 * Uses environment variable REACT_APP_WEATHER_API_KEY
 */
import axios from 'axios';

const BASE = 'https://api.openweathermap.org/data/2.5';
// const KEY = process.env.REACT_APP_WEATHER_API_KEY || '';
const KEY = 'b491b6be2f77bd93febb0ee38b91e6a4';

const client = axios.create({ baseURL: BASE, timeout: 5000 });

export default {
  /**
   * Get weather by city name
   * @param {string} city
   */
  async getWeatherByCity(city) {
    if (!KEY) throw new Error('Missing REACT_APP_WEATHER_API_KEY');
    const res = await client.get('/weather', { params: { q: city, appid: KEY } });
    return res.data;
  }
};
