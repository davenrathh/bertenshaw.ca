"use client";

import { useCallback, useEffect, useRef } from "react";
import { bootLines, scrollPrompt } from "@/content/intro";
import { RetroScreen } from "./retro-screen";

const SEEN_KEY = "intro-seen";
const TYPING_MS = 1000;
const SCAN_MS = 600;
const AUTO_UPGRADE_MS = 1100;
const SKIP_MS = 450;
// Must match the "pinned" media query in globals.css.
const PINNED = "(min-width: 900px) and (min-height: 640px)";

const clamp = (n: number) => Math.min(1, Math.max(0, n));

function markSeen() {
  try {
    sessionStorage.setItem(SEEN_KEY, "1");
  } catch {
    // Storage can be blocked. The intro then plays again next time.
  }
}

function wasSeen() {
  try {
    return sessionStorage.getItem(SEEN_KEY) === "1";
  } catch {
    return false;
  }
}

/** Plays the intro over the page. Returns a function that stops it. */
function play(overlay: HTMLElement, canvas: HTMLCanvasElement, track: HTMLElement) {
  const root = document.documentElement;
  const abort = new AbortController();
  const { signal } = abort;
  const pinned = window.matchMedia(PINNED).matches;
  const screen = new RetroScreen(canvas, bootLines);
  let frame = 0;
  let shown = 0;
  let skipFrom: { at: number; progress: number } | null = null;
  let bootStart = performance.now();
  let booted = false;

  const stop = () => {
    cancelAnimationFrame(frame);
    abort.abort();
  };

  // Removes the extra scroll length without moving what the visitor is looking at.
  const finish = () => {
    stop();
    markSeen();
    const before = track.getBoundingClientRect().bottom;
    root.style.overflowAnchor = "none";
    root.dataset.intro = "off";
    window.scrollBy({ top: track.getBoundingClientRect().bottom - before, behavior: "instant" });
    requestAnimationFrame(() => root.style.removeProperty("overflow-anchor"));
  };

  const skip = () => {
    if (!skipFrom) skipFrom = { at: performance.now(), progress: shown };
  };

  const scrolled = () => {
    const distance = track.offsetHeight - window.innerHeight;
    return distance > 0 ? clamp(window.scrollY / distance) : 0;
  };

  const tick = (now: number) => {
    if (skipFrom) {
      shown = skipFrom.progress + (1 - skipFrom.progress) * clamp((now - skipFrom.at) / SKIP_MS);
    } else if (!booted) {
      const elapsed = now - bootStart;
      booted = elapsed >= TYPING_MS + SCAN_MS || window.scrollY > 0;
      if (!booted) {
        screen.drawBoot(clamp(elapsed / TYPING_MS), clamp((elapsed - TYPING_MS) / SCAN_MS));
      } else {
        overlay.dataset.ready = "";
        bootStart = now;
        screen.drawUpgrade(0);
      }
      frame = requestAnimationFrame(tick);
      return;
    } else if (pinned) {
      const target = scrolled();
      const next = shown + (target - shown) * 0.18;
      const settled = Math.abs(target - next) < 0.002 ? target : next;
      if (settled === shown && shown < 1) {
        frame = requestAnimationFrame(tick);
        return;
      }
      shown = settled;
    } else {
      // Phones get a short version that plays by itself, with a beat to read the old screen.
      shown = clamp((now - bootStart - 500) / AUTO_UPGRADE_MS);
    }
    if (shown >= 1) {
      finish();
      return;
    }
    screen.drawUpgrade(shown);
    overlay.toggleAttribute("data-upgrading", shown > 0.03);
    frame = requestAnimationFrame(tick);
  };

  overlay.style.animation = "none";
  delete overlay.dataset.ready;
  delete overlay.dataset.upgrading;
  screen.capture();
  screen.drawBoot(0, 0);
  canvas.style.background = "transparent";

  overlay.addEventListener("click", skip, { signal });
  window.addEventListener("keydown", (e) => e.key === "Escape" && skip(), { signal });
  if (!pinned) window.addEventListener("touchmove", skip, { signal, passive: true });
  // The page underneath can still take keyboard focus, so never leave a focused link hidden.
  document.addEventListener(
    "focusin",
    (e) => {
      if (!overlay.contains(e.target as Node)) finish();
    },
    { signal },
  );
  window.addEventListener(
    "resize",
    () => {
      if (window.matchMedia(PINNED).matches !== pinned) {
        finish();
        return;
      }
      screen.capture();
      if (booted) screen.drawUpgrade(shown);
    },
    { signal },
  );

  frame = requestAnimationFrame(tick);
  return stop;
}

export function RetroIntro({ children }: { children: React.ReactNode }) {
  const overlay = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const stop = useRef<(() => void) | null>(null);

  const start = useCallback(() => {
    stop.current?.();
    stop.current = null;
    if (!overlay.current || !canvas.current || !track.current) return;
    // CSS decides whether the intro runs. It stays hidden for people who turn animations off.
    if (getComputedStyle(overlay.current).display === "none") return;
    try {
      stop.current = play(overlay.current, canvas.current, track.current);
    } catch {
      document.documentElement.dataset.intro = "off";
    }
  }, []);

  useEffect(() => {
    // Someone who has seen it, or who arrives partway down the page, goes straight to the site.
    if (wasSeen() || window.scrollY > window.innerHeight) {
      document.documentElement.dataset.intro = "off";
    }
    start();
    return () => stop.current?.();
  }, [start]);

  const replay = () => {
    delete document.documentElement.dataset.intro;
    window.scrollTo({ top: 0, behavior: "instant" });
    (document.activeElement as HTMLElement | null)?.blur();
    start();
  };

  return (
    <div className="intro-track -mt-14" ref={track}>
      <div className="intro-stage">
        {children}
        <button className="intro-replay" onClick={replay} type="button">
          Replay the intro
        </button>
      </div>
      <div className="intro-overlay" ref={overlay}>
        <canvas aria-hidden="true" ref={canvas} />
        <p aria-hidden="true" className="intro-prompt">
          {scrollPrompt} <span className="intro-arrow">▼</span>
        </p>
        <button className="intro-skip" type="button">
          Skip intro
        </button>
      </div>
    </div>
  );
}
