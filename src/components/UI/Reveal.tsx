"use client";

import React, { useEffect, useRef, useState } from "react";

type RevealVariant = "up" | "down" | "left" | "right" | "scale" | "fade";
type RevealElement = "div" | "section" | "article" | "li" | "span";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  variant?: RevealVariant;
  as?: RevealElement;
}

type ObserverCallback = () => void;

let sharedObserver: IntersectionObserver | null = null;
const observerCallbacks = new WeakMap<Element, ObserverCallback>();

function getSharedObserver(): IntersectionObserver | null {
  if (typeof window === "undefined" || typeof IntersectionObserver === "undefined") {
    return null;
  }
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            const cb = observerCallbacks.get(entry.target);
            if (cb) {
              cb();
              observerCallbacks.delete(entry.target);
              sharedObserver?.unobserve(entry.target);
            }
          }
        }
      },
      {
        threshold: 0.04,
        rootMargin: "0px 0px -24px 0px",
      }
    );
  }
  return sharedObserver;
}

/**
 * Registers a one-shot IntersectionObserver callback shared across components.
 */
export function observeOnce(
  el: Element,
  onEnter: () => void,
  immediateRatio = 0.96
): () => void {
  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReduced || el.getBoundingClientRect().top < window.innerHeight * immediateRatio) {
    const raf = window.requestAnimationFrame(onEnter);
    return () => window.cancelAnimationFrame(raf);
  }

  const observer = getSharedObserver();
  if (!observer) {
    const raf = window.requestAnimationFrame(onEnter);
    return () => window.cancelAnimationFrame(raf);
  }

  observerCallbacks.set(el, onEnter);
  observer.observe(el);

  return () => {
    observerCallbacks.delete(el);
    observer.unobserve(el);
  };
}

/**
 * Scroll-triggered GPU reveal wrapper using a shared IntersectionObserver.
 * SSR matches initial state cleanly to prevent hydration mismatches.
 */
export function Reveal({
  children,
  className = "",
  delay = 0,
  variant = "up",
  as: Tag = "div",
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return observeOnce(el, () => setVisible(true));
  }, []);

  const style = delay > 0 ? ({ "--reveal-delay": `${delay}ms` } as React.CSSProperties) : undefined;

  return (
    <Tag
      ref={ref as React.RefObject<never>}
      data-variant={variant}
      data-visible={visible ? "true" : "false"}
      style={style}
      className={`sbk-reveal ${className}`.trim()}
    >
      {children}
    </Tag>
  );
}

