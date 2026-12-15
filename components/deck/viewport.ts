"use client";

import { useSyncExternalStore } from "react";

export const STAGE_W = 1280;
export const STAGE_H = 720;
export const BAR_H = 52; // default control bar height (px); compact bar on small screens is 44

type DocFs = Document & { webkitFullscreenElement?: Element; webkitFullscreenEnabled?: boolean; webkitExitFullscreen?: () => void };
type ElFs = HTMLElement & { webkitRequestFullscreen?: () => void };

export function isFullscreen() {
  const d = document as DocFs;
  return Boolean(document.fullscreenElement || d.webkitFullscreenElement);
}

export function toggleFullscreen() {
  const d = document as DocFs;
  const el = document.documentElement as ElFs;
  if (isFullscreen()) {
    if (document.exitFullscreen) document.exitFullscreen().catch(() => {});
    else d.webkitExitFullscreen?.();
  } else if (el.requestFullscreen) {
    el.requestFullscreen().catch(() => {});
  } else {
    el.webkitRequestFullscreen?.();
  }
}

function subscribeViewport(cb: () => void) {
  window.addEventListener("resize", cb);
  window.visualViewport?.addEventListener("resize", cb);
  document.addEventListener("fullscreenchange", cb);
  document.addEventListener("webkitfullscreenchange", cb);
  return () => {
    window.removeEventListener("resize", cb);
    window.visualViewport?.removeEventListener("resize", cb);
    document.removeEventListener("fullscreenchange", cb);
    document.removeEventListener("webkitfullscreenchange", cb);
  };
}

/** Scale that fits the 1280×720 stage into the window above the control bar (letterboxed). */
function computeScale() {
  const vw = window.innerWidth;
  const vh = window.visualViewport?.height ?? window.innerHeight;
  const compact = vw <= 720 || vh <= 500;
  const pad = isFullscreen() ? 0 : compact ? 4 : 12;
  const bar = compact ? 44 : BAR_H; // keep in sync with .bar heights in globals.css
  return Math.max(0.1, Math.min((vw - pad * 2) / STAGE_W, (vh - bar - pad * 2) / STAGE_H));
}

const noopSubscribe = () => () => {};

export const useStageScale = () => useSyncExternalStore(subscribeViewport, computeScale, () => 1);
export const useIsFullscreen = () => useSyncExternalStore(subscribeViewport, isFullscreen, () => false);
export const useFullscreenSupported = () =>
  useSyncExternalStore(
    noopSubscribe,
    () => Boolean(document.fullscreenEnabled || (document as DocFs).webkitFullscreenEnabled),
    () => false,
  );
/** False during the static (server) render, true once hydrated in the browser. */
export const useHydrated = () => useSyncExternalStore(noopSubscribe, () => true, () => false);
