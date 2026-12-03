"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type Options = {
  duration?: number;
  loop?: boolean;
  autoPlay?: boolean;
  initialT?: number;
  /** Where the animation rests when the user prefers reduced motion. */
  staticT?: number;
};

/**
 * A small, shared timeline. State is updated at ~30fps so the SVG and WebGL
 * scenes stay smooth without re-rendering React on every animation frame.
 */
export function usePlayback({
  duration = 9000,
  loop = true,
  autoPlay = true,
  initialT = 0,
  staticT = 0,
}: Options = {}) {
  const reduced = useReducedMotion();
  const tRef = useRef(initialT);
  const [t, setT] = useState(initialT);
  const [playing, setPlaying] = useState(autoPlay);
  const raf = useRef<number | null>(null);
  const last = useRef<number | null>(null);
  const accumulated = useRef(0);

  useEffect(() => {
    if (!reduced) return;
    setPlaying(false);
    if (staticT > 0 && tRef.current === 0) {
      tRef.current = staticT;
      setT(staticT);
    }
  }, [reduced, staticT]);

  useEffect(() => {
    if (!playing) {
      last.current = null;
      return;
    }
    const tick = (now: number) => {
      if (last.current === null) last.current = now;
      const delta = Math.min(64, now - last.current);
      last.current = now;
      accumulated.current += delta;

      if (accumulated.current >= 33) {
        const step = accumulated.current / duration;
        accumulated.current = 0;
        tRef.current += step;
        if (tRef.current >= 1) {
          if (loop) tRef.current %= 1;
          else {
            tRef.current = 1;
            setPlaying(false);
          }
        }
        setT(tRef.current);
      }
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => {
      if (raf.current !== null) cancelAnimationFrame(raf.current);
      raf.current = null;
      last.current = null;
    };
  }, [playing, duration, loop]);

  const toggle = useCallback(() => setPlaying((p) => !p), []);
  const scrub = useCallback((value: number) => {
    const next = Math.min(1, Math.max(0, value));
    tRef.current = next;
    setT(next);
    setPlaying(false);
  }, []);
  const reset = useCallback(() => {
    tRef.current = 0;
    accumulated.current = 0;
    setT(0);
    setPlaying(false);
  }, []);

  return { t, playing, toggle, scrub, reset, reduced };
}
