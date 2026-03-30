import { useRef } from 'react';

/** No-op reveal for portal (tracker uses GSAP). Returns a ref for layout compatibility. */
export function useReveal(_trigger?: unknown) {
  return useRef<HTMLDivElement>(null);
}
