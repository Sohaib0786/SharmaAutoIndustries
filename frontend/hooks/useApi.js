'use client';
import { useCallback, useEffect, useState } from 'react';
import { api } from '@/lib/api';

/** Fetches `path` (null = skip). Returns {data, meta, summary, loading, error, reload}. */
export function useApi(path) {
  const [state, setState] = useState({ data: null, meta: null, summary: null, loading: !!path, error: null });
  const load = useCallback(async () => {
    if (!path) return;
    setState((s) => ({ ...s, loading: true, error: null }));
    try {
      const j = await api(path);
      setState({ data: j.data, meta: j.meta || null, summary: j.summary || null, loading: false, error: null });
    } catch (e) { setState((s) => ({ ...s, loading: false, error: e.message })); }
  }, [path]);
  useEffect(() => { load(); }, [load]);
  return { ...state, reload: load };
}
