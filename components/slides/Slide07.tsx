"use client";

import { useState } from "react";
import SnarksFin from "./SnarksFin";

type SharkProps = { name: string; lens: string; investor: string; reason: string; children: React.ReactNode };

/** A Shark entry: looks exactly like the original; click flips it to show its one-line reason. */
function SharkCard({ name, lens, investor, reason, children }: SharkProps) {
  const [flipped, setFlipped] = useState(false);
  return (
    <button
      type="button"
      className={`flip${flipped ? " flipped" : ""}`}
      aria-pressed={flipped}
      onClick={() => setFlipped((f) => !f)}
    >
      <span className="flip-inner">
        <span className="flip-front" style={{ display: "flex", gap: "9px", alignItems: "center" }}>
          {children}
          <span style={{ display: "block", fontSize: "14px", lineHeight: "1.3" }}>
            <b>{name}</b>
            {` · ${lens}`}
            <br />
            <span style={{ fontWeight: "700", color: "var(--sea-d)" }}>{investor}</span>
            <br />
            <span style={{ fontSize: "12.5px", color: "var(--muted)" }}>{reason}</span>
          </span>
        </span>
        <span className="flip-back" aria-hidden="true" data-added>
          <b>{name}</b>
          <span>{reason}</span>
        </span>
      </span>
    </button>
  );
}

/** 05 · Under the hood: click a Shark to flip it; "Our platform" steps lift on hover. */
export default function Slide07() {
  return (
    <section className="slide">
      <div className="tag">
        <i>05</i>
        Under the hood{" "}
        <span className="ct">· what makes it better than a chatbot</span>
      </div>
      {" "}
      <h1>
        Built to escape{" "}
        <em>the average answer</em>
      </h1>
      {" "}
      <div className="card c-mint" style={{ padding: "8px 18px 10px", marginTop: "8px" }}>
        <div className="lbl" style={{ color: "var(--ink)" }}>The idea engine: same brief, two machines</div>
        {" "}
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginTop: "8px", background: "#ecebe6", border: "2px dashed #8a96a2", borderRadius: "14px", padding: "8px 12px" }}>
          <b style={{ width: "76px", flex: "none", fontSize: "14px", lineHeight: "1.2", color: "#5b6b78" }}>
            PLAIN
            <br />
            CHATBOT
          </b>
          <span style={{ border: "2px solid #8a96a2", borderRadius: "12px", padding: "5px 12px", fontWeight: "700", fontSize: "14px", background: "#fff", color: "#5b6b78" }}>Your brief</span>
          <span style={{ color: "#8a96a2", fontWeight: "800", fontSize: "18px" }}>→</span>
          <span style={{ border: "2px solid #8a96a2", borderRadius: "12px", padding: "5px 12px", fontWeight: "700", fontSize: "14px", background: "#fff", color: "#5b6b78" }}>one model, one prompt</span>
          <span style={{ color: "#8a96a2", fontWeight: "800", fontSize: "18px" }}>→</span>
          <span style={{ border: "2px solid #8a96a2", borderRadius: "12px", padding: "5px 12px", fontWeight: "700", fontSize: "14px", background: "#eceae4", color: "#5b6b78" }}>the average idea, same as everyone else’s</span>
        </div>
        {" "}
        <div style={{ display: "flex", justifyContent: "flex-start", margin: "-7px 0 -9px 52px", position: "relative", zIndex: "3" }}>
          <span style={{ background: "var(--coral)", color: "#fff", border: "2.5px solid var(--ink)", borderRadius: "999px", padding: "2px 14px", fontFamily: "Fraunces", fontWeight: "800", fontSize: "15px" }}>vs</span>
        </div>
        {" "}
        <div style={{ display: "flex", alignItems: "center", gap: "10px", background: "#f3fbf4", border: "2.5px solid var(--ink)", borderRadius: "14px", padding: "10px 12px" }}>
          <b style={{ width: "76px", flex: "none", fontSize: "15px", lineHeight: "1.2", color: "#2e7d4f" }}>
            OUR
            <br />
            PLATFORM
          </b>
          {" "}
          <div style={{ display: "flex", alignItems: "stretch", gap: "8px", flex: "1" }}>
            <div className="card c-white lift" style={{ flex: "1 1 0", minWidth: "0", padding: "9px 7px", boxShadow: "3px 4px 0 var(--ink)", borderRadius: "16px", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <span className="num" style={{ width: "24px", height: "24px", fontSize: "12px" }}>1</span>
                <div style={{ width: "48px", height: "48px", borderRadius: "13px", background: "var(--belly)", border: "2.5px solid var(--ink)", display: "grid", placeItems: "center" }}>
                  <svg viewBox="0 0 60 60" width="38" height="38">
                    <rect x="14" y="8" width="32" height="44" rx="5" fill="#fff" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                    <path d="M21 20 H39 M21 29 H39 M21 38 H32" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                  </svg>
                </div>
              </div>
              {" "}
              <span className="step-rule" aria-hidden="true" />
              <b style={{ fontFamily: "Fraunces", fontSize: "16px", lineHeight: "1.15", marginTop: "6px" }}>Your brief</b>
              <div style={{ fontSize: "13px", lineHeight: "1.3", marginTop: "3px" }}>5 answers on the problem</div>
            </div>
            <span style={{ fontWeight: "800", fontSize: "22px", flex: "none", alignSelf: "center" }}>→</span>
            <div className="card c-white lift" style={{ flex: "1 1 0", minWidth: "0", padding: "9px 7px", boxShadow: "3px 4px 0 var(--ink)", borderRadius: "16px", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <span className="num" style={{ width: "24px", height: "24px", fontSize: "12px" }}>2</span>
                <div style={{ width: "48px", height: "48px", borderRadius: "13px", background: "var(--gold)", border: "2.5px solid var(--ink)", display: "grid", placeItems: "center" }}>
                  <svg viewBox="0 0 60 60" width="38" height="38">
                    <rect x="14" y="6" width="32" height="46" rx="6" fill="#fff" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" transform="rotate(-8 30 30)" />
                    <path d="M30 18 l4 9 10 1 -8 6 3 10 -9 -6 -9 6 3 -10 -8 -6 10 -1z" fill="#f2c14e" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                  </svg>
                </div>
              </div>
              {" "}
              <span className="step-rule" aria-hidden="true" />
              <b style={{ fontFamily: "Fraunces", fontSize: "16px", lineHeight: "1.15", marginTop: "6px" }}>Play first</b>
              <div style={{ fontSize: "13px", lineHeight: "1.3", marginTop: "3px" }}>a what-if card, before any idea</div>
            </div>
            <span style={{ fontWeight: "800", fontSize: "22px", flex: "none", alignSelf: "center" }}>→</span>
            <div className="card c-white lift" style={{ flex: "1 1 0", minWidth: "0", padding: "9px 7px", boxShadow: "3px 4px 0 var(--ink)", borderRadius: "16px", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <span className="num" style={{ width: "24px", height: "24px", fontSize: "12px" }}>3</span>
                <div style={{ width: "48px", height: "48px", borderRadius: "13px", background: "var(--aqua)", border: "2.5px solid var(--ink)", display: "grid", placeItems: "center" }}>
                  <svg viewBox="0 0 60 60" width="38" height="38">
                    <rect x="10" y="34" width="40" height="12" rx="4" fill="#9edbd5" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                    <rect x="10" y="22" width="40" height="12" rx="4" fill="#a9d2f0" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                    <rect x="10" y="10" width="40" height="12" rx="4" fill="#c9c3f3" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                  </svg>
                </div>
              </div>
              {" "}
              <span className="step-rule" aria-hidden="true" />
              <b style={{ fontFamily: "Fraunces", fontSize: "16px", lineHeight: "1.15", marginTop: "6px" }}>Real inputs</b>
              <div className="wrap-original" style={{ fontSize: "13px", lineHeight: "1.3", marginTop: "3px" }}>25 products + class frameworks</div>
            </div>
            <span style={{ fontWeight: "800", fontSize: "22px", flex: "none", alignSelf: "center" }}>→</span>
            <div className="card c-white lift" style={{ flex: "1 1 0", minWidth: "0", padding: "9px 7px", boxShadow: "3px 4px 0 var(--ink)", borderRadius: "16px", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <span className="num" style={{ width: "24px", height: "24px", fontSize: "12px" }}>4</span>
                <div style={{ width: "48px", height: "48px", borderRadius: "13px", background: "var(--blush)", border: "2.5px solid var(--ink)", display: "grid", placeItems: "center" }}>
                  <svg viewBox="0 0 60 60" width="38" height="38">
                    <circle cx="30" cy="30" r="20" fill="#fff" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                    <circle cx="30" cy="30" r="10" fill="#f7b8b8" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                    <circle cx="30" cy="30" r="3" fill="#1f3347" />
                    <path d="M12 48 L 48 12" stroke="#e2685a" strokeWidth="5" strokeLinecap="round" />
                  </svg>
                </div>
              </div>
              {" "}
              <span className="step-rule" aria-hidden="true" />
              <b style={{ fontFamily: "Fraunces", fontSize: "14px", lineHeight: "1.15", marginTop: "6px", whiteSpace: "nowrap" }}>Antialgorithm</b>
              <div style={{ fontSize: "12px", fontWeight: "700", color: "var(--sea-d)", marginTop: "1px" }}>(open-source GitHub skill)</div>
              <div style={{ fontSize: "13px", lineHeight: "1.3", marginTop: "3px" }}>name the obvious answer, avoid it</div>
            </div>
            <span style={{ fontWeight: "800", fontSize: "22px", flex: "none", alignSelf: "center" }}>→</span>
            <div className="card c-white lift" style={{ flex: "2.3 1 0", minWidth: "0", padding: "9px 10px", boxShadow: "3px 4px 0 var(--ink)", borderRadius: "16px", display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <span className="num" style={{ width: "24px", height: "24px", fontSize: "12px" }}>5</span>
                <div style={{ width: "48px", height: "48px", borderRadius: "13px", background: "var(--mint)", border: "2.5px solid var(--ink)", display: "grid", placeItems: "center" }}>
                  <svg viewBox="0 0 60 60" width="38" height="38">
                    <circle cx="18" cy="24" r="10" fill="#f2c14e" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                    <circle cx="42" cy="24" r="10" fill="#bfe6c4" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                    <circle cx="30" cy="42" r="10" fill="#a9d2f0" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                  </svg>
                </div>
                <b style={{ fontFamily: "Fraunces", fontSize: "15px", lineHeight: "1.1", marginLeft: "2px", whiteSpace: "nowrap" }}>Three AIs, not one</b>
              </div>
              {" "}
              <div style={{ fontSize: "12.5px", lineHeight: "1.3", marginTop: "7px", display: "flex", flexDirection: "column", gap: "5px" }}>
                <div>
                  <span className="chip c-gold" style={{ fontSize: "11.5px", padding: "1px 8px" }}>Claude</span>
                  {" "}the anchor: keeps ideas on brief
                </div>
                {" "}
                <div>
                  <span className="chip c-mint" style={{ fontSize: "11.5px", padding: "1px 8px" }}>GLM</span>
                  {" "}
                  <span className="chip c-sea" style={{ fontSize: "11.5px", padding: "1px 8px" }}>Kimi</span>
                  {" "}the top two open-weight models (Z.ai, Moonshot AI). Built by other labs, so their ideas don’t echo Claude’s; set wilder (temp 1.0)
                </div>
              </div>
            </div>
            <span style={{ fontWeight: "800", fontSize: "22px", flex: "none", alignSelf: "center" }}>→</span>
            <div className="card c-white lift" style={{ flex: "1 1 0", minWidth: "0", padding: "9px 7px", boxShadow: "3px 4px 0 var(--ink)", borderRadius: "16px", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <span className="num" style={{ width: "24px", height: "24px", fontSize: "12px" }}>6</span>
                <div style={{ width: "48px", height: "48px", borderRadius: "13px", background: "var(--sea)", border: "2.5px solid var(--ink)", display: "grid", placeItems: "center" }}>
                  <svg viewBox="0 0 60 60" width="38" height="38">
                    <path d="M8 44 A 22 22 0 0 1 52 44" fill="#fff1dc" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                    <path d="M30 44 L 46 26" stroke="#e2685a" strokeWidth="4" strokeLinecap="round" />
                    <circle cx="30" cy="44" r="4" fill="#1f3347" />
                  </svg>
                </div>
              </div>
              {" "}
              <span className="step-rule" aria-hidden="true" />
              <b style={{ fontFamily: "Fraunces", fontSize: "16px", lineHeight: "1.15", marginTop: "6px" }}>Novelty measured</b>
              <div style={{ fontSize: "13px", lineHeight: "1.3", marginTop: "3px" }}>how far from the plain chatbot</div>
            </div>
          </div>
        </div>
      </div>
      {" "}
      <div style={{ display: "flex", alignItems: "center", gap: "12px", margin: "4px 0 0 120px", position: "relative", zIndex: "1" }}>
        <span className="hand" style={{ fontSize: "22px" }}>↓ then the ideas face the Sharks, and</span>
        <span className="hand" style={{ fontSize: "22px", color: "var(--coral)" }}>↻ get reworked with their advice and judged again</span>
      </div>
      {" "}
      <div className="card c-blush" style={{ padding: "8px 18px", marginTop: "2px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <div className="lbl" style={{ color: "var(--ink)", margin: "0" }}>The Sharks: grounded in real investors</div>
          <span style={{ fontSize: "13.5px", fontWeight: "700" }}>all four score D, V and F, out of 30, each through its own lens</span>
        </div>
        {" "}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1.15fr 1fr", gap: "12px", marginTop: "6px", alignItems: "center" }}>
          <SharkCard name="Parks" lens="retail" investor="Lori Greiner" reason="the “Queen of QVC”: knows what sells on shelves">
            <img src="/assets/parks.png" style={{ width: "58px", flex: "none" }} alt="Parks, the retail Shark" />
          </SharkCard>
          <SharkCard name="Bucks" lens="money" investor="Kevin O’Leary" reason="“Mr. Wonderful”: margins, royalties, cash">
            <img src="/assets/bucks.png" style={{ width: "58px", flex: "none" }} alt="Bucks, the money Shark" />
          </SharkCard>
          <SharkCard name="Sparks" lens="brand" investor="Barbara Corcoran & Daymond John" reason="built brands people love">
            <img src="/assets/sparks.png" style={{ width: "58px", flex: "none" }} alt="Sparks, the brand Shark" />
          </SharkCard>
          <SharkCard name="Snarks" lens="contrarian" investor="Mark Cuban" reason="tech investor who pokes holes in hype">
            <SnarksFin width="56" style={{ display: "block", flex: "none" }} />
          </SharkCard>
        </div>
        {" "}
        <p style={{ fontSize: "15px", marginTop: "6px" }}>
          Built from{" "}
          <b>85 real pitch decisions</b>
          {" "}and{" "}
          <b>47 rules</b>
          {" "}·{" "}
          <span className="hand" style={{ fontSize: "21px" }}>then out comes a plan: launch gates, a BMC, STL + OpenSCAD</span>
        </p>
      </div>
      {" "}
      <div className="foot">
        <span>
          <b>Synthetic Shark Tank</b>
          {" "}· MGMT6114 Creative Idea Generation with AI
        </span>
        <span>05 / 07</span>
      </div>
    </section>
  );
}
