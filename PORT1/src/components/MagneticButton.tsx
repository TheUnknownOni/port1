import { useRef, type ReactNode, type MouseEvent } from "react";
import gsap from "gsap";
import { cn } from "../utils/cn";
import { useReducedMotion } from "../hooks/useReducedMotion";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
  ariaLabel?: string;
  external?: boolean;
  strength?: number;
}

/**
 * Magnetic wrapper: the element is gently attracted toward the cursor
 * and springs back on leave. Disabled under reduced-motion.
 */
export function MagneticButton({
  children,
  className,
  href,
  onClick,
  ariaLabel,
  external = false,
  strength = 0.35,
}: MagneticButtonProps) {
  const ref = useRef<HTMLElement | null>(null);
  const reduced = useReducedMotion();

  const onMove = (e: MouseEvent<HTMLElement>) => {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    gsap.to(ref.current, {
      x: x * strength,
      y: y * strength,
      duration: 0.4,
      ease: "power3.out",
    });
  };

  const onLeave = () => {
    if (!ref.current) return;
    gsap.to(ref.current, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.4)" });
  };

  const shared = {
    ref: ref as React.RefObject<HTMLAnchorElement & HTMLButtonElement>,
    onMouseMove: onMove,
    onMouseLeave: onLeave,
    "aria-label": ariaLabel,
    className: cn("inline-flex items-center justify-center", className),
    "data-magnetic": true,
  };

  if (href) {
    return (
      <a
        {...shared}
        href={href}
        onClick={onClick}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }
  return (
    <button {...shared} type="button" onClick={onClick}>
      {children}
    </button>
  );
}
