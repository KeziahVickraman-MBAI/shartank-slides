"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { slides } from "@/components/slides";
import { navigate, useLastMain, useSlideIndex } from "./location";
import { APPENDIX_START, SlideContext, TOTAL } from "./SlideContext";
import {
  STAGE_H,
  STAGE_W,
  isFullscreen,
  toggleFullscreen,
  useFullscreenSupported,
  useHydrated,
  useIsFullscreen,
  useStageScale,
} from "./viewport";

export default function Deck() {
  const index = useSlideIndex();
  const lastMain = useLastMain();
  const scale = useStageScale();
  const fs = useIsFullscreen();
  const fsSupported = useFullscreenSupported();
  const ready = useHydrated();
  // Slide transitions are switched on only after the first painted frame, so opening /#7 shows
  // slide 7 straight away instead of cross-fading from the server-rendered cover.
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    if (!ready) return;
    let id = requestAnimationFrame(() => {
      id = requestAnimationFrame(() => setArmed(true));
    });
    return () => cancelAnimationFrame(id);
  }, [ready]);

  // playKeys[i] increments every time slide i opens (or Replay is pressed); JS animations key off it.
  const [playKeys, setPlayKeys] = useState<number[]>(() => Array(TOTAL).fill(0));
  const [shown, setShown] = useState(index);
  if (shown !== index) {
    setShown(index);
    setPlayKeys((k) => k.map((v, i) => (i === index ? v + 1 : v)));
  }

  const frameRefs = useRef<(HTMLDivElement | null)[]>([]);
  const pointerFocus = useRef(false); // true when the current focus came from a mouse/touch press
  const touch = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    document.title = `${slides[index].title} · Synthetic Shark Tank (${index + 1}/${TOTAL})`;
  }, [index]);

  const replay = useCallback((i: number) => {
    frameRefs.current[i]?.getAnimations({ subtree: true }).forEach((a) => {
      if (typeof CSSAnimation !== "undefined" && a instanceof CSSAnimation) {
        a.cancel();
        a.play();
      }
    });
    setPlayKeys((k) => k.map((v, j) => (j === i ? v + 1 : v)));
  }, []);

  // Keyboard: ← → PageUp PageDown Space, Home, End, A (appendix), F (full screen), Esc.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t?.closest("input, textarea, select, [contenteditable='true']")) return;
      if (e.key === "Tab") pointerFocus.current = false;
      // Space on a keyboard-focused control activates that control instead of turning the page.
      // After a mouse/touch click, focus stays on the clicked control; Space then still turns the
      // page (and preventDefault stops it re-clicking that control).
      const control = t?.closest("button, a, [role='button'], [tabindex]:not([tabindex='-1'])");
      const onControl = Boolean(control) && !pointerFocus.current;
      switch (e.key) {
        case "ArrowRight":
        case "PageDown":
          e.preventDefault();
          navigate(index + 1);
          break;
        case "ArrowLeft":
        case "PageUp":
          e.preventDefault();
          navigate(index - 1);
          break;
        case " ":
          if (onControl) return;
          e.preventDefault();
          navigate(e.shiftKey ? index - 1 : index + 1);
          break;
        case "Home":
          e.preventDefault();
          navigate(0);
          break;
        case "End":
          e.preventDefault();
          navigate(TOTAL - 1);
          break;
        case "a":
        case "A":
          navigate(APPENDIX_START - 1);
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
    const onPointer = () => {
      pointerFocus.current = true;
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer, true);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer, true);
    };
  }, [index]);

  // Swipe left/right on touch screens.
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
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) navigate(dx < 0 ? index + 1 : index - 1);
  };

  const isAppendix = index >= APPENDIX_START - 1;

  return (
    <div className={`deck${ready ? " is-ready" : ""}${armed ? " is-armed" : ""}${fs ? " is-fullscreen" : ""}`}>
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
          <button type="button" className="btn" onClick={() => navigate(0)} aria-label="Start (go to the cover)">
            <span aria-hidden="true">⤒</span>
            <span className="btn-text"> Start</span>
          </button>
        </div>
        <div className="bar-group bar-center">
          <button type="button" className="btn btn-icon" onClick={() => navigate(index - 1)} disabled={index === 0} aria-label="Previous slide">
            ◀
          </button>
          <span className="counter" aria-live="polite" aria-atomic="true">
            <span className="sr-only">Slide </span>
            {index + 1}
            <span aria-hidden="true"> / </span>
            <span className="sr-only"> of </span>
            {TOTAL}
          </span>
          <button
            type="button"
            className="btn btn-icon"
            onClick={() => navigate(index + 1)}
            disabled={index === TOTAL - 1}
            aria-label="Next slide"
          >
            ▶
          </button>
        </div>
        <div className="bar-group bar-right">
          <button
            type="button"
            className={`btn${isAppendix ? " is-on" : ""}`}
            onClick={() => navigate(APPENDIX_START - 1)}
            aria-label="Appendix (go to A1)"
          >
            <span className="btn-text">Appendix </span>
            <span className="btn-short" aria-hidden="true">
              A
            </span>
            <span aria-hidden="true">→</span>
          </button>
          <button type="button" className="btn" onClick={() => window.print()} aria-label="Print / PDF (print or save as PDF)">
            <span aria-hidden="true" className="btn-glyph">
              ⎙
            </span>
            <span className="btn-text">Print / PDF</span>
          </button>
          {fsSupported && (
            <button
              type="button"
              className="btn"
              onClick={toggleFullscreen}
              aria-label={fs ? "Exit full screen" : "Full screen"}
              aria-pressed={fs}
            >
              <span aria-hidden="true" className="btn-glyph">
                ⛶
              </span>
              <span className="btn-text">{fs ? "Exit full screen" : "Full screen"}</span>
            </button>
          )}
        </div>
      </nav>
    </div>
  );
}
