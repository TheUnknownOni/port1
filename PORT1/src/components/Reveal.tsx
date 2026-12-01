import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "../hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  /** ScrollTrigger start position */
  start?: string;
}

/**
 * Scroll-triggered reveal: rise + fade + de-blur, scrubbed-in once
 * with a soft ease. Renders plain content under reduced-motion.
 */
export function Reveal({ children, className, delay = 0, y = 32, start = "top 86%" }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !ref.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { y, opacity: 0, filter: "blur(10px)" },
        {
          y: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 1.1,
          delay,
          ease: "power3.out",
          scrollTrigger: { trigger: ref.current, start, once: true },
        },
      );
    }, ref);
    return () => ctx.revert();
  }, [reduced, delay, y, start]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
