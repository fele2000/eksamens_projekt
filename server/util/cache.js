const cache = new Map();

export function getCached(key) {
  const entry = cache.get(key);

  if (!entry || entry.expiresAt < Date.now()) {
    return null;
  }

  return entry.value;
}

export function setCached(key, value, minutes) {
  cache.set(key, { value, expiresAt: Date.now() + minutes * 60 * 1000 });
}
