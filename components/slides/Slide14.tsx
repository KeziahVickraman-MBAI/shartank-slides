"use client";

import { useState } from "react";

/** Appendix A4 · the full comparison: click a column heading to highlight that column. */
export default function Slide14() {
  const [col, setCol] = useState<number | null>(null);
  const toggle = (k: number) => setCol((c) => (c === k ? null : k));
  const heading = (k: number, name: string) => ({
    role: "button",
    tabIndex: 0,
    "aria-pressed": col === k,
    "aria-label": `${name}: ${col === k ? "remove highlight" : "highlight this column"}`,
    onClick: () => toggle(k),
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggle(k);
      }
      if (e.key === "Escape") setCol(null);
    },
  });
  return (
    <section className="slide">
      <div className="tag">
        <i>A4</i>
        Appendix{" "}
        <span className="ct">· the full comparison</span>
      </div>
      {" "}
      <h1 style={{ fontSize: "40px" }}>
        How the three approaches{" "}
        <em>compare</em>
        , in full
      </h1>
      {" "}
      <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "4px" }}>
        <span style={{ fontSize: "12.5px", display: "flex", gap: "10px", alignItems: "center" }}>
          <span style={{ display: "inline-block", width: "12px", height: "12px", background: "#c9ebcd", border: "1.5px solid #888", borderRadius: "3px" }} />
          strong{" "}
          <span style={{ display: "inline-block", width: "12px", height: "12px", background: "#fff1d6", border: "1.5px solid #888", borderRadius: "3px" }} />
          some{" "}
          <span style={{ display: "inline-block", width: "12px", height: "12px", background: "#fbe1e1", border: "1.5px solid #888", borderRadius: "3px" }} />
          weak{" "}
          <span style={{ color: "var(--muted)" }}>· the team’s reading</span>
        </span>
      </div>
      {" "}
      <div style={{ border: "2px dashed #3f86c4", borderRadius: "10px", padding: "4px 12px", fontSize: "13px", margin: "8px 0", background: "#f2f8fd" }}>
        <b style={{ color: "#3f86c4" }}>Why two novelty rows?</b>
        {" "}The platform’s index only scores ideas made inside it, so we also judged all three approaches ourselves.
      </div>
      {" "}
      <div className="cmp" data-col={col ?? undefined} style={{ display: "grid", gridTemplateColumns: "150px 1fr 1fr 1fr", gap: "8px 8px" }}>
        <div />
        <div {...heading(1, "Human only")} style={{ border: "2.5px solid var(--ink)", borderRadius: "10px", background: "#fff1d6", textAlign: "center", display: "flex", alignItems: "center", justifyContent: "center", lineHeight: "1.15", fontFamily: "Fraunces", fontWeight: "800", fontSize: "19px", padding: "3px 0" }}>Human only</div>
        <div {...heading(2, "Human + AI chat")} style={{ border: "2.5px solid var(--ink)", borderRadius: "10px", background: "#e6e4f4", textAlign: "center", display: "flex", alignItems: "center", justifyContent: "center", lineHeight: "1.15", fontFamily: "Fraunces", fontWeight: "800", fontSize: "19px", padding: "3px 0" }}>Human + AI chat</div>
        <div {...heading(3, "Synthetic Shark Tank")} style={{ border: "2.5px solid var(--ink)", borderRadius: "10px", background: "#9edbd5", textAlign: "center", display: "flex", alignItems: "center", justifyContent: "center", lineHeight: "1.15", fontFamily: "Fraunces", fontWeight: "800", fontSize: "19px", padding: "3px 0" }}>Synthetic Shark Tank</div>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <b style={{ fontSize: "13px", letterSpacing: "1.2px", color: "#3f86c4" }}>NOVELTY · BY INDEX</b>
          <span style={{ fontSize: "11.5px", color: "var(--muted)" }}>0–100: distance from plain AI’s answer</span>
        </div>
        <div style={{ background: "#efede8", border: "1.5px solid #b9b3a6", borderRadius: "10px", padding: "6px 10px", fontSize: "13.5px", lineHeight: "1.3", display: "flex", alignItems: "center", gap: "8px" }}>Not scored: made outside the platform</div>
        <div style={{ background: "#fbe1e1", border: "1.5px solid #b9b3a6", borderRadius: "10px", padding: "6px 10px", fontSize: "13.5px", lineHeight: "1.3", display: "flex", alignItems: "center", gap: "8px" }}>
          <b style={{ fontFamily: "Fraunces", fontSize: "22px" }}>3–16</b>
          {" "}plain AI answers, the benchmark
        </div>
        <div style={{ background: "#c9ebcd", border: "3px solid var(--ink)", borderRadius: "10px", padding: "6px 10px", fontSize: "13.5px", lineHeight: "1.3", display: "flex", alignItems: "center", gap: "8px" }}>
          <b style={{ fontFamily: "Fraunces", fontSize: "22px" }}>35–63</b>
          {" "}our four selected ideas
        </div>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <b style={{ fontSize: "13px", letterSpacing: "1.2px", color: "#3f86c4" }}>NOVELTY · BY US</b>
          <span style={{ fontSize: "11.5px", color: "var(--muted)" }}>the team’s own judgement</span>
        </div>
        <div style={{ background: "#fff1d6", border: "1.5px solid #b9b3a6", borderRadius: "10px", padding: "6px 10px", fontSize: "13.5px", lineHeight: "1.3", display: "flex", alignItems: "center", gap: "8px" }}>1 idea close to transformational, 4 ordinary</div>
        <div style={{ background: "#fbe1e1", border: "1.5px solid #b9b3a6", borderRadius: "10px", padding: "6px 10px", fontSize: "13.5px", lineHeight: "1.3", display: "flex", alignItems: "center", gap: "8px" }}>Conventional: close to the catalogue until pushed</div>
        <div style={{ background: "#c9ebcd", border: "3px solid var(--ink)", borderRadius: "10px", padding: "6px 10px", fontSize: "13.5px", lineHeight: "1.3", display: "flex", alignItems: "center", gap: "8px" }}>4 novel ideas: 2 implementable, 2 bolder but worth showing</div>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <b style={{ fontSize: "13px", letterSpacing: "1.2px", color: "var(--ink)" }}>IDEAS PRODUCED</b>
        </div>
        <div style={{ background: "#fbe1e1", border: "1.5px solid #b9b3a6", borderRadius: "10px", padding: "6px 10px", fontSize: "13.5px", lineHeight: "1.3", display: "flex", alignItems: "center", gap: "8px" }}>5, then she stopped</div>
        <div style={{ background: "#c9ebcd", border: "1.5px solid #b9b3a6", borderRadius: "10px", padding: "6px 10px", fontSize: "13.5px", lineHeight: "1.3", display: "flex", alignItems: "center", gap: "8px" }}>144 branches on 8 mind maps</div>
        <div style={{ background: "#fff1d6", border: "3px solid var(--ink)", borderRadius: "10px", padding: "6px 10px", fontSize: "13.5px", lineHeight: "1.3", display: "flex", alignItems: "center", gap: "8px" }}>12 per run, plus 4 plain answers</div>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <b style={{ fontSize: "13px", letterSpacing: "1.2px", color: "var(--ink)" }}>VARIETY</b>
        </div>
        <div style={{ background: "#fbe1e1", border: "1.5px solid #b9b3a6", borderRadius: "10px", padding: "6px 10px", fontSize: "13.5px", lineHeight: "1.3", display: "flex", alignItems: "center", gap: "8px" }}>Narrow</div>
        <div style={{ background: "#c9ebcd", border: "1.5px solid #b9b3a6", borderRadius: "10px", padding: "6px 10px", fontSize: "13.5px", lineHeight: "1.3", display: "flex", alignItems: "center", gap: "8px" }}>Wide after an exclusion prompt: 8 product spaces</div>
        <div style={{ background: "#fbe1e1", border: "3px solid var(--ink)", borderRadius: "10px", padding: "6px 10px", fontSize: "13.5px", lineHeight: "1.3", display: "flex", alignItems: "center", gap: "8px" }}>One theme per run</div>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <b style={{ fontSize: "13px", letterSpacing: "1.2px", color: "var(--ink)" }}>JUDGING</b>
        </div>
        <div style={{ background: "#fbe1e1", border: "1.5px solid #b9b3a6", borderRadius: "10px", padding: "6px 10px", fontSize: "13.5px", lineHeight: "1.3", display: "flex", alignItems: "center", gap: "8px" }}>None; self-doubt</div>
        <div style={{ background: "#fff1d6", border: "1.5px solid #b9b3a6", borderRadius: "10px", padding: "6px 10px", fontSize: "13.5px", lineHeight: "1.3", display: "flex", alignItems: "center", gap: "8px" }}>One voice, only when asked</div>
        <div style={{ background: "#c9ebcd", border: "3px solid var(--ink)", borderRadius: "10px", padding: "6px 10px", fontSize: "13.5px", lineHeight: "1.3", display: "flex", alignItems: "center", gap: "8px" }}>4 Sharks, blind, with a control idea</div>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <b style={{ fontSize: "13px", letterSpacing: "1.2px", color: "var(--ink)" }}>DEVELOPING</b>
          <span style={{ fontSize: "11.5px", color: "var(--muted)" }}>one idea</span>
        </div>
        <div style={{ background: "#fbe1e1", border: "1.5px solid #b9b3a6", borderRadius: "10px", padding: "6px 10px", fontSize: "13.5px", lineHeight: "1.3", display: "flex", alignItems: "center", gap: "8px" }}>Doubts noted, not solved</div>
        <div style={{ background: "#c9ebcd", border: "1.5px solid #b9b3a6", borderRadius: "10px", padding: "6px 10px", fontSize: "13.5px", lineHeight: "1.3", display: "flex", alignItems: "center", gap: "8px" }}>Deepest on request: a costed hardware plan</div>
        <div style={{ background: "#c9ebcd", border: "3px solid var(--ink)", borderRadius: "10px", padding: "6px 10px", fontSize: "13.5px", lineHeight: "1.3", display: "flex", alignItems: "center", gap: "8px" }}>Price, repeat sales, first test and limits</div>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <b style={{ fontSize: "13px", letterSpacing: "1.2px", color: "var(--ink)" }}>MAIN LIMIT</b>
        </div>
        <div style={{ background: "#efede8", border: "1.5px solid #b9b3a6", borderRadius: "10px", padding: "6px 10px", fontSize: "13.5px", lineHeight: "1.3", display: "flex", alignItems: "center", gap: "8px" }}>Runs out of steam and holds back bolder ideas</div>
        <div style={{ background: "#efede8", border: "1.5px solid #b9b3a6", borderRadius: "10px", padding: "6px 10px", fontSize: "13.5px", lineHeight: "1.3", display: "flex", alignItems: "center", gap: "8px" }}>Sticks to the user’s first idea; needs skilled prompting</div>
        <div style={{ background: "#efede8", border: "3px solid var(--ink)", borderRadius: "10px", padding: "6px 10px", fontSize: "13.5px", lineHeight: "1.3", display: "flex", alignItems: "center", gap: "8px" }}>AI Sharks re-score ideas built on their own advice, so scores can creep up</div>
      </div>
      {" "}
      <div className="foot">
        <span>
          <b>Synthetic Shark Tank</b>
          {" "}· Appendix: the concepts behind it
        </span>
        <span>A4 / A5</span>
      </div>
    </section>
  );
}
