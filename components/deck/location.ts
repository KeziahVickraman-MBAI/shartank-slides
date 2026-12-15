"use client";

import { useSyncExternalStore } from "react";
import { APPENDIX_START, SLIDE, TOTAL } from "./SlideContext";

/**
 * The URL hash (#1 … #15) is the single source of truth for the current slide, so refresh and
 * shared links land on the same slide. Also remembers the last main (non-appendix) slide visited,
 * for the appendix "Back to the presentation" link.
 */

const LAST_MAIN_KEY = "sst-last-main";
const DEFAULT_LAST_MAIN = SLIDE.thanks - 1; // 0-based
const listeners = new Set<() => void>();
let prev: number | null = null;

/** "#7" -> 6 (0-based), or null when the hash is not a slide number. */
export function hashToIndex(hash: string): number | null {
  const n = Number.parseInt(hash.replace(/^#/, ""), 10);
  return Number.isInteger(n) && n >= 1 && n <= TOTAL && String(n) === hash.replace(/^#/, "") ? n - 1 : null;
}

const currentIndex = () => hashToIndex(window.location.hash) ?? 0;
const isMain = (i: number) => i < APPENDIX_START - 1;

function remember(i: number | null) {
  if (i !== null && isMain(i)) {
    try {
      sessionStorage.setItem(LAST_MAIN_KEY, String(i));
    } catch {
      /* storage unavailable (private mode): fall back to default */
    }
  }
}

function emit() {
  remember(prev);
  prev = currentIndex();
  remember(prev);
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  if (listeners.size === 0) {
    prev = currentIndex();
    remember(prev);
    window.addEventListener("hashchange", emit);
  }
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
    if (listeners.size === 0) window.removeEventListener("hashchange", emit);
  };
}

/**
 * Go to a 0-based slide. Replaces the hash (no history spam); <a href="#n"> links still push history.
 * Uses location.replace on the fragment, NOT history.replaceState: Next's App Router patches
 * history.* to track its own URL and would later restore a stale hash. A fragment-only
 * location.replace never reloads the page; the later `hashchange` re-emit is harmless.
 */
export function navigate(i: number) {
  const next = Math.max(0, Math.min(TOTAL - 1, i));
  if (currentIndex() === next && hashToIndex(window.location.hash) !== null) return;
  window.location.replace(`#${next + 1}`);
  emit(); // the URL updates synchronously; notify now instead of waiting for the async hashchange
}

export function useSlideIndex() {
  return useSyncExternalStore(subscribe, currentIndex, () => 0);
}

export function useLastMain() {
  return useSyncExternalStore(
    subscribe,
    () => {
      const i = currentIndex();
      if (isMain(i)) return i;
      let saved = NaN;
      try {
        saved = Number(sessionStorage.getItem(LAST_MAIN_KEY) ?? NaN);
      } catch {
        /* ignore */
      }
      return Number.isInteger(saved) && isMain(saved) ? saved : DEFAULT_LAST_MAIN;
    },
    () => DEFAULT_LAST_MAIN,
  );
}
