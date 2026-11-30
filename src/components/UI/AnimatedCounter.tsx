"use client";

import React, { useEffect, useRef, useState } from "react";
import { observeOnce } from "@/components/UI/Reveal";

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  duration?: number;
  className?: string;
}

/**
 * Smoothly counts from 0 up to `target` when scrolled into view.
 * Renders final value during SSR for SEO and zero hydration mismatch.
 */
export function AnimatedCounter({
  target,
  suffix = "",
  duration = 1350,
  className = "",
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [count, setCount] = useState(target);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let rafId = 0;

    const cleanupObserver = observeOnce(
      el,
      () => {
        const start = performance.now();
        setCount(0);

        const step = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCount(Math.round(target * eased));
          if (progress < 1) {
            rafId = window.requestAnimationFrame(step);
          } else {
            setCount(target);
          }
        };

        rafId = window.requestAnimationFrame(step);
      },
      1.0
    );

    return () => {
      cleanupObserver();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [target, duration]);

  return (
    <span ref={ref} className={`tabular-nums inline-block ${className}`.trim()}>
      {count}
      {suffix}
    </span>
  );
}

