import { readCache, writeCache } from '../utils/cache';

describe('cache error branches', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test('readCache returns null if JSON.parse throws', () => {
    // put invalid JSON
    localStorage.setItem('weather:badjson', '{ not: json');
    const val = readCache('badjson');
    expect(val).toBeNull();
  });

  test('writeCache swallows setItem errors', () => {
    const original = localStorage.setItem;
    localStorage.setItem = () => {
      throw new Error('quota');
    };
    expect(() => writeCache('X', { a: 1 })).not.toThrow();
    // restore
    localStorage.setItem = original;
  });
});
