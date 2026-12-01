import type Lenis from "lenis";

/**
 * Singleton holder for the Lenis instance so any component
 * (nav, buttons) can trigger smooth anchor scrolling.
 */
export const scrollStore: { lenis: Lenis | null } = { lenis: null };

export function scrollToId(id: string): void {
  const el = document.getElementById(id);
  if (!el) return;
  if (scrollStore.lenis) {
    scrollStore.lenis.scrollTo(el, { offset: 0, duration: 1.6 });
  } else {
    el.scrollIntoView({ behavior: "smooth" });
  }
}
