import { useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Smooth scroll powered by Lenis, properly synced with GSAP ScrollTrigger.
 * Uses GSAP's ticker for the RAF loop to ensure both systems share the same
 * frame timing — this eliminates jitter between scroll position and animations.
 */
export function SmoothScroll() {
  const reducedMotion = useReducedMotion();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (reducedMotion) return;

    const lenis = new Lenis({
      // A lower lerp makes the wheel glide instead of stepping. Keep the
      // duration out of it: when both are set Lenis prefers the lerp, and one
      // source of truth is easier to tune.
      lerp: 0.085,
      smoothWheel: true,
      // Touch keeps the platform's native momentum; forcing Lenis on touch
      // makes phones feel laggy.
      syncTouch: false,
      touchMultiplier: 1.2,
      wheelMultiplier: 0.95,
      gestureOrientation: "vertical",
      // Nav links land softly instead of snapping a full section.
      anchors: { offset: -80 },
    });

    lenisRef.current = lenis;

    // Sync Lenis scroll position with ScrollTrigger on every scroll event.
    lenis.on("scroll", ScrollTrigger.update);

    // Use GSAP's ticker as the single RAF loop — this is the key to no jitter.
    // Both Lenis interpolation and ScrollTrigger updates happen in the same
    // frame. Keep the exact callback so cleanup removes it.
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.off("scroll", ScrollTrigger.update);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  return null;
}
