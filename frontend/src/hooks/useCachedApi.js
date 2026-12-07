import { useCallback, useEffect, useRef, useState } from 'react';

const memoryCache = new Map();

export const invalidateApiCache = (prefix = '') => {
  for (const key of memoryCache.keys()) {
    if (!prefix || key.startsWith(prefix)) {
      memoryCache.delete(key);
    }
  }
};

export const useCachedApi = (cacheKey, fetcher, deps = [], ttlMs = 30000) => {
  const cachedEntry = memoryCache.get(cacheKey);
  const hasFreshCache = cachedEntry && Date.now() - cachedEntry.timestamp < ttlMs;

  const [data, setData] = useState(hasFreshCache ? cachedEntry.data : null);
  const [loading, setLoading] = useState(!hasFreshCache);
  const [error, setError] = useState(null);
  const fetcherRef = useRef(fetcher);
  fetcherRef.current = fetcher;

  const load = useCallback(
    async ({ forceRefresh = false } = {}) => {
      const existing = memoryCache.get(cacheKey);
      if (!forceRefresh && existing && Date.now() - existing.timestamp < ttlMs) {
        setData(existing.data);
        setLoading(false);
        setError(null);
        return existing.data;
      }

      setLoading(true);
      setError(null);
      try {
        const result = await fetcherRef.current();
        memoryCache.set(cacheKey, { data: result, timestamp: Date.now() });
        setData(result);
        return result;
      } catch (err) {
        setError(err.message || 'Failed to load data.');
        return null;
      } finally {
        setLoading(false);
      }
    },
    [cacheKey, ttlMs]
  );

  useEffect(() => {
    load({ forceRefresh: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [load, ...deps]);

  return {
    data,
    loading,
    error,
    refresh: () => load({ forceRefresh: true }),
  };
};