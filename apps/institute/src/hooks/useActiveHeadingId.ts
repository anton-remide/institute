import { useEffect, useState } from 'react';

/**
 * Tracks which heading id is “current” while scrolling (reading position ~upper viewport).
 * Expects elements with matching `id` to exist in the DOM (e.g. article `h1`–`h3`).
 */
export function useActiveHeadingId(ids: string[]): string | null {
  const [active, setActive] = useState<string | null>(() => ids[0] ?? null);

  useEffect(() => {
    if (ids.length === 0) {
      setActive(null);
      return;
    }

    setActive(ids[0]);

    const markerY = () => window.innerHeight * 0.22;

    const update = () => {
      let current = ids[0];
      const y = markerY();
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= y) current = id;
        else break;
      }
      setActive(current);
    };

    const raf = requestAnimationFrame(() => {
      requestAnimationFrame(update);
    });
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [ids.join('\0')]);

  return active;
}
