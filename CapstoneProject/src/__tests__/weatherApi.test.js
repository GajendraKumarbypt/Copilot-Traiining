/**
 * Tests for weatherApi client module.
 */
import axios from 'axios';

jest.mock('axios');

describe('weatherApi', () => {
  beforeEach(() => jest.resetModules());

  test('throws if missing API key', async () => {
    // Ensure env var not set
    delete process.env.REACT_APP_WEATHER_API_KEY;
    const api = require('../api/weatherApi').default;
    await expect(api.getWeatherByCity('X')).rejects.toThrow('Missing REACT_APP_WEATHER_API_KEY');
  });

  test('calls axios with correct params when key present', async () => {
    process.env.REACT_APP_WEATHER_API_KEY = 'abc';
    const mockResp = { data: { ok: true } };
    // Provide a client with get()
    const client = { get: jest.fn().mockResolvedValue(mockResp) };
    // Ensure module uses our mock of axios
    jest.doMock('axios', () => ({ create: () => client }));
    const api = require('../api/weatherApi').default;
    const res = await api.getWeatherByCity('Town');
    expect(client.get).toHaveBeenCalledWith('/weather', { params: { q: 'Town', appid: 'abc' } });
    expect(res).toEqual({ ok: true });
  });
});
