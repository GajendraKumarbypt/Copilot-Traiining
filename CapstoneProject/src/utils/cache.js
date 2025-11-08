/**
 * Simple TTL cache using localStorage.
 * Keys are namespaced with "weather:".
 */
const NAMESPACE = 'weather:';
const TTL_MS = 1000 * 60 * 5; // 5 minutes

function key(city) {
  return `${NAMESPACE}${city.toLowerCase()}`;
}

/**
 * Read cached value if not expired
 * @param {string} city
 */
export function readCache(city) {
  try {
    const raw = localStorage.getItem(key(city));
    if (!raw) return null;
    const obj = JSON.parse(raw);
    if (Date.now() - obj.t > TTL_MS) {
      localStorage.removeItem(key(city));
      return null;
    }
    return obj.v;
  } catch (e) {
    return null;
  }
}

/**
 * Write cache with timestamp
 * @param {string} city
 * @param {any} value
 */
export function writeCache(city, value) {
  try {
    localStorage.setItem(key(city), JSON.stringify({ t: Date.now(), v: value }));
  } catch (e) {
    // ignore storage errors (quota, disabled)
  }
}
