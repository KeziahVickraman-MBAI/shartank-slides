"use client";

import { createContext, useContext } from "react";

export type SlideCtx = {
  /** True while this slide is the one on screen. */
  active: boolean;
  /** Increments every time the slide opens or Replay is pressed; use as an effect trigger. */
  playKey: number;
  /** Restart this slide's entrance animations. */
  replay: () => void;
};

export const SlideContext = createContext<SlideCtx>({ active: true, playKey: 0, replay: () => {} });

export const useSlide = () => useContext(SlideContext);

/** Slide numbers used in URL hashes (#1 … #15). */
export const SLIDE = {
  cover: 1,
  contents: 2,
  ribbon: 3,
  funnels: 4,
  seller: 5,
  process: 6,
  hood: 7,
  demo: 8,
  conclusion: 9,
  thanks: 10,
  a1: 11,
  a2: 12,
  a3: 13,
  a4: 14,
  a5: 15,
} as const;

export const TOTAL = 15;
export const APPENDIX_START = SLIDE.a1;
