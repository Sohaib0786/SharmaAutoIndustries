'use client';

import { useCallback, useEffect, useState } from 'react';
import { api } from '@/lib/api';

export function useApi(path) {
  
  const [data, setData] = useState(null);
  const [meta, setMeta] = useState(null);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(Boolean(path));
  const [error, setError] = useState(null);

  // Function to fetch data from the API
  const fetchData = useCallback(async () => {
    // Do nothing if no path is provided
    if (!path) {
      return;
    }

    // Start loading and clear any previous error
    setLoading(true);
    setError(null);

    try {
      const response = await api(path);

      // Save the returned data
      setData(response.data);
      setMeta(response.meta || null);
      setSummary(response.summary || null);
    } catch (err) {
      // Save the error message if the request fails
      setError(err.message);
    } finally {
      // Stop loading whether the request succeeded or failed
      setLoading(false);
    }
  }, [path]);

  // Automatically fetch data when the component loads or when `path` changes
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Return all values along with a `reload` function for manual refetching
  return {
    data,
    meta,
    summary,
    loading,
    error,
    reload: fetchData,
  };
}