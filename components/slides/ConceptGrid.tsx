"use client";

import { useState } from "react";

/**
 * Appendix concept-card grid (A1–A3). Click a card (or focus it and press Enter/Space) to give it a
 * focus state; click it again or press Esc to clear. Links inside cards behave as normal links.
 */
export default function ConceptGrid({ style, children }: { style: React.CSSProperties; children: React.ReactNode }) {
  const [sel, setSel] = useState<number | null>(null);

  const cardIndex = (target: EventTarget) => {
    const el = target as HTMLElement;
    if (el.closest("a")) return null;
    const card = el.closest(".concepts > .card");
    return card?.parentElement ? Array.from(card.parentElement.children).indexOf(card) : null;
  };
  const toggle = (i: number | null) => i !== null && setSel((s) => (s === i ? null : i));

  return (
    // Delegated handlers: each card is focusable (tabIndex) and labelled by its own heading.
    <div
      className="grid concepts"
      style={style}
      data-sel={sel ?? undefined}
      onClick={(e) => toggle(cardIndex(e.target))}
      onKeyDown={(e) => {
        if (e.key === "Escape") setSel(null);
        if ((e.key === "Enter" || e.key === " ") && !(e.target as HTMLElement).closest("a")) {
          e.preventDefault();
          toggle(cardIndex(e.target));
        }
      }}
    >
      {children}
    </div>
  );
}
