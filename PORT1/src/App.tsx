import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { scrollStore } from "./app/scroll";
import { useScrollProgress } from "./hooks/useScrollProgress";
import { useReducedMotion } from "./hooks/useReducedMotion";
import { useIsMobile } from "./hooks/useIsMobile";
import { Scene } from "./canvas/Scene";
import { Loader } from "./components/Loader";
import { Nav } from "./components/Nav";
import { Cursor } from "./components/Cursor";
import { ToastProvider } from "./components/Toast";
import { Hero } from "./sections/Hero";
import { About } from "./sections/About";
import { Services } from "./sections/Services";
import { TechStack } from "./sections/TechStack";
import { Projects } from "./sections/Projects";
import { Certification } from "./sections/Certification";
import { Contact } from "./sections/Contact";
import { Footer } from "./sections/Footer";

gsap.registerPlugin(ScrollTrigger);

/** Detect WebGL support for the graceful CSS fallback path. */
function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

/** If the WebGL canvas crashes, fall back to the static glass scene. */
class WebGLErrorBoundary extends Component<
  { children: ReactNode; onError: () => void },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.hasError ? null : this.props.children;
  }
}

/** Elegant static fallback — pure CSS glass + gradient prism. */
function CssFallback() {
  return (
    <div aria-hidden className="fixed inset-0 z-0 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 50% 42%, rgba(139,92,246,0.22) 0%, transparent 65%), radial-gradient(ellipse 50% 40% at 78% 70%, rgba(34,211,238,0.14) 0%, transparent 60%), radial-gradient(ellipse 45% 35% at 20% 78%, rgba(232,121,249,0.12) 0%, transparent 60%)",
        }}
      />
      <svg
        viewBox="0 0 200 180"
        className="absolute top-1/2 left-1/2 h-[46vmin] w-[46vmin] -translate-x-1/2 -translate-y-1/2 opacity-60"
      >
        <defs>
          <linearGradient id="fbStroke" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#22D3EE" />
            <stop offset="50%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#E879F9" />
          </linearGradient>
        </defs>
        <polygon
          points="100,18 28,152 172,152"
          fill="rgba(139,92,246,0.08)"
          stroke="url(#fbStroke)"
          strokeWidth="1.5"
        />
        <polygon
          points="100,58 58,140 142,140"
          fill="none"
          stroke="rgba(234,242,255,0.25)"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}

/**
 * App shell — owns the Lenis + GSAP sync, the master scroll timeline
 * (one ScrollTrigger writes progress; the camera rig reads it), the
 * loader gate and the persistent fixed WebGL canvas behind the DOM.
 */
export default function App() {
  const progressRef = useScrollProgress();
  const reduced = useReducedMotion();
  const isMobile = useIsMobile();
  const [loaded, setLoaded] = useState(false);
  const [webgl, setWebgl] = useState<boolean>(() => supportsWebGL());
  const lenisRef = useRef<Lenis | null>(null);

  /* Lenis ↔ GSAP sync + master scroll timeline */
  useEffect(() => {
    const lenis = new Lenis({
      duration: reduced ? 0 : 1.15,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !reduced,
      lerp: reduced ? 1 : 0.1,
    });
    scrollStore.lenis = lenis;
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // Master timeline — the single source of scroll progress for the 3D journey
    const master = ScrollTrigger.create({
      start: 0,
      end: () => ScrollTrigger.maxScroll(window),
      onUpdate: (self) => {
        progressRef.current.value = self.progress;
      },
    });

    return () => {
      master.kill();
      gsap.ticker.remove(raf);
      lenis.destroy();
      scrollStore.lenis = null;
      lenisRef.current = null;
    };
  }, [progressRef, reduced]);

  /* Lock scroll during loading, release on completion */
  useEffect(() => {
    if (!loaded) {
      lenisRef.current?.stop();
      document.body.style.overflow = "hidden";
    } else {
      lenisRef.current?.start();
      document.body.style.overflow = "";
      ScrollTrigger.refresh();
      if (!reduced) {
        gsap.fromTo(
          "#hero",
          { scale: 1.06, opacity: 0.35 },
          { scale: 1, opacity: 1, duration: 1.5, ease: "power2.out" },
        );
      }
    }
  }, [loaded, reduced]);

  const lowPower = isMobile || reduced;

  return (
    <ToastProvider>
      <div className="relative min-h-screen bg-ink-0">
        {/* Ambient spectral backdrop (behind the canvas) */}
        <div
          aria-hidden
          className="fixed inset-0 z-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(17,22,42,0.9) 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 85% 85%, rgba(139,92,246,0.12) 0%, transparent 60%), radial-gradient(ellipse 50% 40% at 10% 80%, rgba(34,211,238,0.08) 0%, transparent 60%)",
          }}
        />

        {/* Persistent WebGL canvas */}
        {webgl ? (
          <div className="fixed inset-0 z-0">
            <WebGLErrorBoundary onError={() => setWebgl(false)}>
              <Scene progressRef={progressRef} reduced={reduced} lowPower={lowPower} />
            </WebGLErrorBoundary>
          </div>
        ) : (
          <CssFallback />
        )}

        {/* Content layer */}
        <div className="relative z-10">
          <main>
            <Hero />
            <About />
            <Services />
            <TechStack />
            <Projects />
            <Certification />
            <Contact />
          </main>
          <Footer />
        </div>

        <Nav progressRef={progressRef} visible={loaded} />
        <Cursor />
        <div className="grain" aria-hidden />

        {!loaded && <Loader onComplete={() => setLoaded(true)} />}
      </div>
    </ToastProvider>
  );
}
