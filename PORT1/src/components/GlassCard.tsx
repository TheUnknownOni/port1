import { useCallback, type ReactNode, type MouseEvent } from "react";
import { cn } from "../utils/cn";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  /** Spectral gradient border + cursor sheen (default true) */
  framed?: boolean;
}

/**
 * The core glassmorphism surface: blurred translucent panel,
 * 1px spectral gradient border, inner top highlight and a
 * holographic sheen that follows the cursor.
 */
export function GlassCard({ children, className, framed = true }: GlassCardProps) {
  const onMove = useCallback((e: MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${((e.clientX - rect.left) / rect.width) * 100}%`);
    el.style.setProperty("--my", `${((e.clientY - rect.top) / rect.height) * 100}%`);
  }, []);

  return (
    <div
      onMouseMove={onMove}
      className={cn("glass holo rounded-3xl", framed && "spectral-border", className)}
    >
      {children}
    </div>
  );
}
