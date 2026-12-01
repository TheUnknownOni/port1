import { useEffect, useRef, useState } from "react";
import { useProgress } from "@react-three/drei";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { cn } from "../utils/cn";

const MIN_DURATION = 2500;
const NAME = "SHEHROZ KHAN";

/**
 * Cinematic opening title sequence.
 * Real asset progress (drei useProgress) blended with a 2.5 s minimum
 * display time. A wireframe prism crystallises into glass as the
 * percentage rises; exit is a light-beam wipe into the hero scene.
 */
export function Loader({ onComplete }: { onComplete: () => void }) {
  const { progress } = useProgress();
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(0);
  const [exiting, setExiting] = useState(false);
  const startRef = useRef(0);
  const doneRef = useRef(false);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    if (startRef.current === 0) startRef.current = Date.now();
    onCompleteRef.current = onComplete;
    let raf = 0;
    const tick = () => {
      const elapsed = Date.now() - startRef.current;
      const timePct = Math.min(100, (elapsed / MIN_DURATION) * 100);
      const real = progress; // 0 → 100 from the asset loader
      const target = real >= 100 ? timePct : Math.max(real, timePct * 0.92);
      setDisplay((d) => Math.max(d, Math.min(target, 100)));

      if (real >= 100 && elapsed >= MIN_DURATION && !doneRef.current) {
        doneRef.current = true;
        setDisplay(100);
        setExiting(true);
        window.setTimeout(() => onCompleteRef.current(), reduced ? 350 : 950);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [progress, reduced, onComplete]);

  const pct = Math.floor(display);
  const perimeter = 3 * 130; // approx. triangle perimeter for edge trace
  const fillOpacity = (display / 100) * 0.32;

  return (
    <div
      role="status"
      aria-label={`Loading portfolio, ${pct} percent`}
      className={cn(
        "fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink-0 transition-opacity duration-700",
        exiting && "opacity-0",
      )}
    >
      {/* Light-beam wipe */}
      <div
        aria-hidden
        className="absolute inset-0 origin-left bg-gradient-to-r from-white via-cyan-100 to-transparent transition-transform duration-[600ms] ease-in-out"
        style={{ transform: exiting ? "scaleX(1)" : "scaleX(0)" }}
      />

      <div className="relative flex flex-col items-center px-6">
        {/* Crystallising prism */}
        <svg viewBox="0 0 200 180" className="h-40 w-40 sm:h-52 sm:w-52" aria-hidden>
          <defs>
            <linearGradient id="prismStroke" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#22D3EE" />
              <stop offset="50%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#E879F9" />
            </linearGradient>
            <linearGradient id="prismFill" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#22D3EE" />
              <stop offset="55%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#E879F9" />
            </linearGradient>
          </defs>

          {/* Glass fill that grows with progress */}
          <polygon points="100,18 28,152 172,152" fill="url(#prismFill)" opacity={fillOpacity} />
          {/* Inner facet */}
          <polygon
            points="100,58 58,140 142,140"
            fill="url(#prismFill)"
            opacity={fillOpacity * 0.6}
          />
          {/* Wireframe */}
          <polygon
            points="100,18 28,152 172,152"
            fill="none"
            stroke="rgba(234,242,255,0.28)"
            strokeWidth="1"
          />
          <polygon
            points="100,58 58,140 142,140"
            fill="none"
            stroke="rgba(234,242,255,0.18)"
            strokeWidth="1"
          />
          {/* Spectral edge trace */}
          <polygon
            points="100,18 28,152 172,152"
            fill="none"
            stroke="url(#prismStroke)"
            strokeWidth="2"
            strokeLinejoin="round"
            strokeDasharray={perimeter}
            strokeDashoffset={perimeter * (1 - display / 100)}
          />
        </svg>

        {/* Name — masked staggered reveal */}
        <h1 className="font-display mt-8 overflow-hidden text-2xl font-semibold tracking-[0.35em] text-pearl sm:text-3xl">
          {NAME.split("").map((ch, i) => (
            <span key={i} className="loader-letter" style={{ animationDelay: `${i * 45}ms` }}>
              {ch === " " ? "\u00A0" : ch}
            </span>
          ))}
        </h1>
        <p className="font-mono mt-3 text-[11px] tracking-[0.4em] text-mist uppercase">
          Full Stack · AI-Native Builder
        </p>

        {/* Counter + progress hairline */}
        <div className="mt-10 flex w-56 flex-col items-center gap-3">
          <span className="font-mono text-sm text-cyan-glow tabular-nums">
            {String(pct).padStart(3, "0")}
          </span>
          <div className="h-px w-full overflow-hidden bg-white/10">
            <div
              className="spectrum-line h-full w-full origin-left"
              style={{ transform: `scaleX(${display / 100})` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
