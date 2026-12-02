"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { siteBrand } from "@/data/statusData";
import "./LogoLoader.css";

// Plays once per browser session, and only when the visit starts on the home page.
// The decision is made by an inline script in app/layout.tsx before first paint:
// it adds this class to <html> only for that first home-page load, so refreshes,
// later visits to home and client-side navigation never show the loader again.
export const INTRO_PLAY_CLASS = "sbk-intro-play";

const noopSubscribe = () => () => {};
const shouldPlaySnapshot = () => document.documentElement.classList.contains(INTRO_PLAY_CLASS);
// The server always renders the loader; CSS keeps it hidden unless the class is set.
const serverSnapshot = () => true;

// Logo pieces cut from /images/status-kw-logo-orange.webp (720 × 314):
// the "S" stroke on its own (box removed) and the wordmark.
const S_SRC = "/images/loader/status-s-orange.webp";
const TEXT_SRC = "/images/loader/status-text-orange.webp";

// When the screen starts lifting away, and how long that takes (match the CSS).
const INTRO_MS = 2950;
const EXIT_MS = 650;
// Safety net in case an image never fires load.
const MAX_WAIT_MS = 2500;

export default function LogoLoader() {
  const shouldPlay = useSyncExternalStore(noopSubscribe, shouldPlaySnapshot, serverSnapshot);
  const [done, setDone] = useState(false);
  const visible = shouldPlay && !done;
  const [loaded, setLoaded] = useState(0);
  const [forceReady, setForceReady] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const sRef = useRef<HTMLImageElement>(null);
  const textRef = useRef<HTMLImageElement>(null);

  const ready = forceReady || loaded >= 2;

  useEffect(() => {
    if (!visible) return;

    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = "hidden";

    // Images may already be loaded before hydration attached onLoad
    if (sRef.current?.complete && textRef.current?.complete) setForceReady(true);
    const fallback = window.setTimeout(() => setForceReady(true), MAX_WAIT_MS);

    return () => {
      window.clearTimeout(fallback);
      html.style.overflow = prevOverflow;
    };
  }, [visible]);

  useEffect(() => {
    if (!ready) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hold = reduce ? 500 : INTRO_MS;
    const leaveTimer = window.setTimeout(() => setLeaving(true), hold);
    const doneTimer = window.setTimeout(() => {
      document.documentElement.classList.remove(INTRO_PLAY_CLASS);
      setDone(true);
    }, hold + EXIT_MS);
    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(doneTimer);
    };
  }, [ready]);

  if (!visible) return null;

  const onImgLoad = () => setLoaded((n) => n + 1);

  return (
    <div
      className={`sbk-intro ${ready ? "is-ready" : ""} ${leaving ? "is-leaving" : ""}`}
      role="status"
      aria-label={`Loading ${siteBrand.name}`}
    >
      <div className="sbk-intro-logo">
        {/* Icon: S draws top → bottom, then the box traces around it */}
        <div className="sbk-intro-icon">
          <svg
            className="sbk-intro-box"
            viewBox="0 0 206 314"
            aria-hidden="true"
          >
            {/* Starts just right of the gap the S passes through in the
                bottom edge, runs right → up → left → down round the square
                and ends at the other side of the gap */}
            <path
              d="M113 188.5 H188.5 V8.5 H8.5 V188.5 H90"
              pathLength={1}
            />
          </svg>
          <img
            ref={sRef}
            src={S_SRC}
            alt=""
            className="sbk-intro-s"
            onLoad={onImgLoad}
            draggable={false}
          />
        </div>

        {/* Wordmark: slides out from behind the icon while the whole
            logo re-centres */}
        <div className="sbk-intro-text-wrap">
          <img
            ref={textRef}
            src={TEXT_SRC}
            alt=""
            className="sbk-intro-text"
            onLoad={onImgLoad}
            draggable={false}
          />
        </div>
      </div>
    </div>
  );
}
