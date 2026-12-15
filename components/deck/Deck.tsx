"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { slides } from "@/components/slides";
import { APPENDIX_START, SLIDE, SlideContext, TOTAL } from "./SlideContext";

const STAGE_W = 1280;
const STAGE_H = 720;
const BAR_H = 52; // footer control bar height (px, unscaled)
const LAST_MAIN_KEY = "sst-last-main";

/** "#7" -> 6 (0-based), or null when the hash is not a slide number. */
function hashToIndex(hash: string): number | null {
  const n = Number.parseInt(hash.replace(/^#/, ""), 10);
  return Number.isInteger(n) && n >= 1 && n <= TOTAL ? n - 1 : null;
}

function isFullscreen() {
  const d = document as Document & { webkitFullscreenElement?: Element };
  return Boolean(document.fullscreenElement || d.webkitFullscreenElement);
}

function toggleFullscreen() {
  const d = document as Document & { webkitExitFullscreen?: () => void };
  const el = document.documentElement as HTMLElement & { webkitRequestFullscreen?: () => void };
  if (isFullscreen()) {
    if (document.exitFullscreen) document.exitFullscreen().catch(() => {});
    else d.webkitExitFullscreen?.();
  } else if (el.requestFullscreen) {
    el.requestFullscreen().catch(() => {});
  } else {
    el.webkitRequestFullscreen?.();
  }
}

export default function Deck() {
  const [index, setIndex] = useState(0);
  const [ready, setReady] = useState(false);
  const [scale, setScale] = useState(1);
  const [playKeys, setPlayKeys] = useState<number[]>(() => Array(TOTAL).fill(0));
  const [lastMain, setLastMain] = useState(SLIDE.thanks - 1);
  const [fs, setFs] = useState(false);
  const [fsSupported, setFsSupported] = useState(false);
  const frameRefs = useRef<(HTMLDivElement | null)[]>([]);
  const touch = useRef<{ x: number; y: number } | null>(null);

  // Navigate to a 0-based slide. Keyboard/button moves replace the hash so refresh keeps the slide
  // without flooding history; <a href="#n"> links still create history entries naturally.
  const go = useCallback((i: number) => {
    const next = Math.max(0, Math.min(TOTAL - 1, i));
    setIndex(next);
    if (hashToIndex(window.location.hash) !== next) {
      history.replaceState(null, "", `#${next + 1}`);
    }
  }, []);

  // Before first paint: read the hash, restore "last main slide", measure the window.
  useLayoutEffect(() => {
    const fromHash = hashToIndex(window.location.hash);
    if (fromHash !== null) setIndex(fromHash);
    const saved = Number(sessionStorage.getItem(LAST_MAIN_KEY));
    if (Number.isInteger(saved) && saved >= 0 && saved < APPENDIX_START - 1) setLastMain(saved);
    const d = document as Document & { webkitFullscreenEnabled?: boolean };
    setFsSupported(Boolean(document.fullscreenEnabled || d.webkitFullscreenEnabled));

    const measure = () => {
      const vw = window.innerWidth;
      const vh = window.visualViewport?.height ?? window.innerHeight;
      const pad = isFullscreen() ? 0 : vw < 700 ? 4 : 12;
      setScale(Math.max(0.1, Math.min((vw - pad * 2) / STAGE_W, (vh - BAR_H - pad * 2) / STAGE_H)));
      setFs(isFullscreen());
    };
    measure();
    setReady(true);
    window.addEventListener("resize", measure);
    window.visualViewport?.addEventListener("resize", measure);
    document.addEventListener("fullscreenchange", measure);
    document.addEventListener("webkitfullscreenchange", measure);
    return () => {
      window.removeEventListener("resize", measure);
      window.visualViewport?.removeEventListener("resize", measure);
      document.removeEventListener("fullscreenchange", measure);
      document.removeEventListener("webkitfullscreenchange", measure);
    };
  }, []);

  // Links such as <a href="#11"> and the browser back button.
  useEffect(() => {
    const onHash = () => {
      const i = hashToIndex(window.location.hash);
      if (i !== null) setIndex(i);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  // Each time a slide opens: bump its play key (JS-driven animations) and remember the last main slide.
  useEffect(() => {
    setPlayKeys((k) => k.map((v, i) => (i === index ? v + 1 : v)));
    if (index < APPENDIX_START - 1) {
      setLastMain(index);
      sessionStorage.setItem(LAST_MAIN_KEY, String(index));
    }
    document.title = `${slides[index].title} · Synthetic Shark Tank (${index + 1}/${TOTAL})`;
  }, [index]);

  const replay = useCallback((i: number) => {
    const frame = frameRefs.current[i];
    frame?.getAnimations({ subtree: true }).forEach((a) => {
      if (typeof CSSAnimation !== "undefined" && a instanceof CSSAnimation) {
        a.cancel();
        a.play();
      }
    });
    setPlayKeys((k) => k.map((v, j) => (j === i ? v + 1 : v)));
  }, []);

  // Keyboard controls.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t?.closest("input, textarea, select, [contenteditable='true']")) return;
      // Space/Enter on a focused control activates it instead of turning the page.
      const onControl = Boolean(t?.closest("button, a, [role='button'], [tabindex]:not([tabindex='-1'])"));
      switch (e.key) {
        case "ArrowRight":
        case "PageDown":
          e.preventDefault();
          go(index + 1);
          break;
        case "ArrowLeft":
        case "PageUp":
          e.preventDefault();
          go(index - 1);
          break;
        case " ":
          if (onControl) return;
          e.preventDefault();
          go(e.shiftKey ? index - 1 : index + 1);
          break;
        case "Home":
          e.preventDefault();
          go(0);
          break;
        case "End":
          e.preventDefault();
          go(TOTAL - 1);
          break;
        case "a":
        case "A":
          go(APPENDIX_START - 1);
          break;
        case "f":
        case "F":
          toggleFullscreen();
          break;
        case "Escape":
          if (isFullscreen()) toggleFullscreen();
          break;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, index]);

  const onTouchStart = (e: React.TouchEvent) => {
    const p = e.touches[0];
    touch.current = { x: p.clientX, y: p.clientY };
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    const start = touch.current;
    touch.current = null;
    if (!start) return;
    const p = e.changedTouches[0];
    const dx = p.clientX - start.x;
    const dy = p.clientY - start.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? index + 1 : index - 1);
  };

  const isAppendix = index >= APPENDIX_START - 1;

  return (
    <div className={`deck${ready ? " is-ready" : ""}${fs ? " is-fullscreen" : ""}`}>
      <div className="progress" aria-hidden="true">
        <span style={{ width: `${((index + 1) / TOTAL) * 100}%` }} />
      </div>

      <main className="viewport" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        <h1 className="sr-only">Synthetic Shark Tank: class presentation</h1>
        <div className="stage" style={{ width: STAGE_W * scale, height: STAGE_H * scale }}>
          <div className="stage-inner" style={{ transform: `scale(${scale})` }}>
            {slides.map(({ Component, title }, i) => (
              <div
                key={title}
                ref={(el) => {
                  frameRefs.current[i] = el;
                }}
                className={`frame${i === index ? " active" : ""}${i < index ? " before" : ""}`}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${TOTAL}: ${title}`}
                inert={i !== index}
              >
                <SlideContext.Provider value={{ active: i === index, playKey: playKeys[i], replay: () => replay(i) }}>
                  <Component />
                </SlideContext.Provider>
                {i >= APPENDIX_START - 1 && (
                  <a className="slide-ui back-link no-print" href={`#${lastMain + 1}`} data-added>
                    ← Back to the presentation
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </main>

      <nav className="bar" aria-label="Slide controls">
        <div className="bar-group">
          <button type="button" className="btn" onClick={() => go(0)} aria-label="Start: go to the cover">
            <span aria-hidden="true">⤒</span>
            <span className="btn-text"> Start</span>
          </button>
        </div>
        <div className="bar-group bar-center">
          <button type="button" className="btn btn-icon" onClick={() => go(index - 1)} disabled={index === 0} aria-label="Previous slide">
            ◀
          </button>
          <span className="counter" aria-live="polite" aria-atomic="true">
            <span className="sr-only">Slide </span>
            {index + 1}
            <span aria-hidden="true"> / </span>
            <span className="sr-only"> of </span>
            {TOTAL}
          </span>
          <button type="button" className="btn btn-icon" onClick={() => go(index + 1)} disabled={index === TOTAL - 1} aria-label="Next slide">
            ▶
          </button>
        </div>
        <div className="bar-group bar-right">
          <button
            type="button"
            className={`btn${isAppendix ? " is-on" : ""}`}
            onClick={() => go(APPENDIX_START - 1)}
            aria-label="Appendix: go to A1"
          >
            <span className="btn-text">Appendix </span>
            <span aria-hidden="true">→</span>
          </button>
          <button type="button" className="btn" onClick={() => window.print()} aria-label="Print or save as PDF">
            <span aria-hidden="true" className="btn-glyph">⎙</span>
            <span className="btn-text">Print / PDF</span>
          </button>
          {fsSupported && (
            <button type="button" className="btn" onClick={toggleFullscreen} aria-label={fs ? "Exit full screen" : "Full screen"} aria-pressed={fs}>
              <span aria-hidden="true" className="btn-glyph">⛶</span>
              <span className="btn-text">{fs ? "Exit full screen" : "Full screen"}</span>
            </button>
          )}
        </div>
      </nav>
    </div>
  );
}
