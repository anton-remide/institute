import { useState, useMemo, useCallback } from 'react';

export function useColumnFilters<T extends Record<string, unknown>>(data: T[]) {
  const [filters, setFilters] = useState<Record<string, string[]>>({});

  const getUniqueValues = useCallback(
    (field: string) => {
      const vals = new Set<string>();
      data.forEach((item) => {
        const v = item[field];
        if (v != null) vals.add(String(v));
      });
      return [...vals].sort((a, b) => a.localeCompare(b));
    },
    [data],
  );

  const applyFilter = useCallback((field: string, selected: string[]) => {
    setFilters((prev) => {
      if (selected.length === 0) {
        const next = { ...prev };
        delete next[field];
        return next;
      }
      return { ...prev, [field]: selected };
    });
  }, []);

  const clearFilter = useCallback((field: string) => {
    setFilters((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }, []);

  const clearAll = useCallback(() => setFilters({}), []);

  const filtered = useMemo(() => {
    const entries = Object.entries(filters);
    if (entries.length === 0) return data;
    return data.filter((item) =>
      entries.every(([field, selected]) => {
        if (selected.length === 0) return true;
        return selected.includes(String(item[field] ?? ''));
      }),
    );
  }, [data, filters]);

  const activeCount = Object.keys(filters).length;

  return {
    filters,
    applyFilter,
    clearFilter,
    clearAll,
    filtered,
    getUniqueValues,
    activeCount,
  };
}
