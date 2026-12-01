import { useRef } from "react";

/**
 * Shared mutable scroll-progress store (0 → 1).
 * A single ScrollTrigger writes to it; the R3F camera rig reads it every frame.
 * A ref (not state) keeps the render loop at 60 fps with zero re-renders.
 */
export interface ScrollProgressRef {
  value: number;
}

export function useScrollProgress(): React.RefObject<ScrollProgressRef> {
  return useRef<ScrollProgressRef>({ value: 0 });
}
