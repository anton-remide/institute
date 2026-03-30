import { useState, useEffect, useCallback } from 'react';
import type { Entity } from '../types/tracker';
import { getEntitiesProgressive, clearEntityCache } from '../data/trackerDataLoader';
import { supabase } from '../lib/supabase';

interface ProgressiveEntitiesState {
  data: Entity[] | null;
  loading: boolean;
  progress: { loaded: number; total: number };
  error: string | null;
  refetch: () => void;
}

export function useProgressiveEntities(): ProgressiveEntitiesState {
  const [data, setData] = useState<Entity[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState({ loaded: 0, total: 0 });
  const [error, setError] = useState<string | null>(null);
  const [trigger, setTrigger] = useState(0);

  useEffect(() => {
    if (!supabase) {
      setLoading(false);
      setError(
        'Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file so entity data can load.',
      );
      setData(null);
      return;
    }

    const signal = { cancelled: false };
    setLoading(true);
    setError(null);

    getEntitiesProgressive(
      (entities, loaded, total) => {
        if (!signal.cancelled) {
          setData(entities);
          setProgress({ loaded, total });
        }
      },
      signal,
    )
      .then(() => {
        if (!signal.cancelled) setLoading(false);
      })
      .catch((err) => {
        if (!signal.cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load entities');
          setLoading(false);
        }
      });

    return () => {
      signal.cancelled = true;
    };
  }, [trigger]);

  const refetch = useCallback(() => {
    clearEntityCache();
    setData(null);
    setProgress({ loaded: 0, total: 0 });
    setTrigger((n) => n + 1);
  }, []);

  return { data, loading, progress, error, refetch };
}
