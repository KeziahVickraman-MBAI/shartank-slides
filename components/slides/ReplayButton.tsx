"use client";

import { useSlide } from "@/components/deck/SlideContext";

/** Small "↻ Replay" pill, top-right of the slide. Screen only (hidden in print). */
export default function ReplayButton({ label = "Replay this slide's animation" }: { label?: string }) {
  const { replay } = useSlide();
  return (
    <button type="button" className="slide-ui no-print" onClick={replay} aria-label={label} data-added>
      <span aria-hidden="true">↻</span> Replay
    </button>
  );
}
