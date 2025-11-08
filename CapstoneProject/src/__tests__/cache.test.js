import { readCache, writeCache } from '../utils/cache';

describe('cache util', () => {
  beforeEach(() => localStorage.clear());

  test('write and read within TTL', () => {
    writeCache('A', { foo: 'bar' });
    const val = readCache('A');
    expect(val).toEqual({ foo: 'bar' });
  });

  test('expired entries are removed', () => {
    // simulate an old timestamp
    localStorage.setItem('weather:old', JSON.stringify({ t: Date.now() - 1000 * 60 * 60, v: { x: 1 } }));
    const val = readCache('old');
    expect(val).toBeNull();
  });
});
