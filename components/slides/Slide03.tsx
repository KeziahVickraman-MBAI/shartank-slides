"use client";

import { useState } from "react";

/** 01 · How we got here: hover or click a diamond (or its pinch point) to highlight both. */
export default function Slide03() {
  const [hover, setHover] = useState(0);
  const [pinned, setPinned] = useState(0);
  const hl = hover || pinned;
  const bind = (k: number) => ({
    role: "button",
    tabIndex: 0,
    "aria-pressed": pinned === k,
    onMouseEnter: () => setHover(k),
    onMouseLeave: () => setHover(0),
    onFocus: () => setHover(k),
    onBlur: () => setHover(0),
    onClick: () => setPinned((p) => (p === k ? 0 : k)),
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        setPinned((p) => (p === k ? 0 : k));
      }
    },
  });
  return (
    <section className="slide">
      <div className="tag">
        <i>01</i>
        How we got here{" "}
        <span className="ct">· our own Double Diamond</span>
      </div>
      {" "}
      <h1>
        Diverge, converge, three times, to land on{" "}
        <em>one seller</em>
      </h1>
      {" "}
      <div style={{ marginTop: "44px" }}>
        <svg viewBox="0 0 1150 340" style={{ width: "100%", display: "block" }} className="ribbon" data-hl={hl || undefined}>
          <g className={`dia${hl === 1 ? " on" : ""}`} {...bind(1)}>
            <title data-added>Diamond 1: diverge, converge. Highlights pinch point 1, Synthetic Shark Tank</title>
            <path d="M40 150 C 110 142, 145 38, 205 38 C 265 38, 300 142, 370 150 C 300 158, 265 262, 205 262 C 145 262, 110 158, 40 150 Z" fill="#9edbd5" stroke="#1f3347" strokeWidth="3" />
            <line x1="205" y1="46" x2="205" y2="254" stroke="#1f3347" strokeWidth="2" strokeDasharray="5 5" opacity=".45" />
            <text x="134.5" y="156" textAnchor="middle" fontFamily="Caveat" fontWeight="700" fontSize="24" fill="#1f3347">diverge</text>
            <text x="275.5" y="156" textAnchor="middle" fontFamily="Caveat" fontWeight="700" fontSize="24" fill="#1f3347">converge</text>
            <text x="205" y="24" textAnchor="middle" fontFamily="Figtree" fontWeight="800" fontSize="13" letterSpacing="1.5" fill="#5b6b78">DIAMOND 1</text>
          </g>
          <g className={`dia${hl === 2 ? " on" : ""}`} {...bind(2)}>
            <title data-added>Diamond 2: diverge, converge. Highlights pinch point 2, What-if cards + DVF Sharks</title>
            <path d="M370 150 C 440 142, 475 38, 535 38 C 595 38, 630 142, 700 150 C 630 158, 595 262, 535 262 C 475 262, 440 158, 370 150 Z" fill="#a9d2f0" stroke="#1f3347" strokeWidth="3" />
            <line x1="535" y1="46" x2="535" y2="254" stroke="#1f3347" strokeWidth="2" strokeDasharray="5 5" opacity=".45" />
            <text x="464.5" y="156" textAnchor="middle" fontFamily="Caveat" fontWeight="700" fontSize="24" fill="#1f3347">diverge</text>
            <text x="605.5" y="156" textAnchor="middle" fontFamily="Caveat" fontWeight="700" fontSize="24" fill="#1f3347">converge</text>
            <text x="535" y="24" textAnchor="middle" fontFamily="Figtree" fontWeight="800" fontSize="13" letterSpacing="1.5" fill="#5b6b78">DIAMOND 2</text>
          </g>
          <g className={`dia${hl === 3 ? " on" : ""}`} {...bind(3)}>
            <title data-added>Diamond 3: diverge, converge. Highlights pinch point 3, One seller, a new product</title>
            <path d="M700 150 C 770 142, 805 38, 865 38 C 925 38, 960 142, 1030 150 C 960 158, 925 262, 865 262 C 805 262, 770 158, 700 150 Z" fill="#c9c3f3" stroke="#1f3347" strokeWidth="3" />
            <line x1="865" y1="46" x2="865" y2="254" stroke="#1f3347" strokeWidth="2" strokeDasharray="5 5" opacity=".45" />
            <text x="794.5" y="156" textAnchor="middle" fontFamily="Caveat" fontWeight="700" fontSize="24" fill="#1f3347">diverge</text>
            <text x="935.5" y="156" textAnchor="middle" fontFamily="Caveat" fontWeight="700" fontSize="24" fill="#1f3347">converge</text>
            <text x="865" y="24" textAnchor="middle" fontFamily="Figtree" fontWeight="800" fontSize="13" letterSpacing="1.5" fill="#5b6b78">DIAMOND 3</text>
          </g>
          <circle cx="40" cy="150" r="14" fill="#fff" stroke="#1f3347" strokeWidth="3" />
          <text x="34" y="306" fontFamily="Figtree" fontWeight="800" fontSize="15" fill="#1f3347">START</text>
          <g className={`pinch${hl === 1 ? " on" : ""}`} {...bind(1)}>
            <title data-added>1: Synthetic Shark Tank (pinch point after diamond 1)</title>
            <circle cx="370" cy="150" r="22" fill="#f2c14e" stroke="#1f3347" strokeWidth="3" />
            <text x="370" y="157" textAnchor="middle" fontFamily="Fraunces" fontWeight="800" fontSize="19" fill="#1f3347">1</text>
            <rect x="288" y="278" width="164" height="56" rx="16" fill="#fff" stroke="#1f3347" strokeWidth="2.5" />
            <text x="370" y="302" textAnchor="middle" fontFamily="Fraunces" fontWeight="800" fontSize="17" fill="#1f3347">Synthetic</text>
            <text x="370" y="323" textAnchor="middle" fontFamily="Fraunces" fontWeight="800" fontSize="17" fill="#1f3347">Shark Tank</text>
            <line x1="370" y1="174" x2="370" y2="278" stroke="#1f3347" strokeWidth="2.5" />
          </g>
          <g className={`pinch${hl === 2 ? " on" : ""}`} {...bind(2)}>
            <title data-added>2: What-if cards + DVF Sharks (pinch point after diamond 2)</title>
            <circle cx="700" cy="150" r="22" fill="#f2c14e" stroke="#1f3347" strokeWidth="3" />
            <text x="700" y="157" textAnchor="middle" fontFamily="Fraunces" fontWeight="800" fontSize="19" fill="#1f3347">2</text>
            <rect x="618" y="278" width="164" height="56" rx="16" fill="#fff" stroke="#1f3347" strokeWidth="2.5" />
            <text x="700" y="302" textAnchor="middle" fontFamily="Fraunces" fontWeight="800" fontSize="17" fill="#1f3347">What-if cards</text>
            <text x="700" y="323" textAnchor="middle" fontFamily="Fraunces" fontWeight="800" fontSize="17" fill="#1f3347">+ DVF Sharks</text>
            <line x1="700" y1="174" x2="700" y2="278" stroke="#1f3347" strokeWidth="2.5" />
          </g>
          <g className={`pinch${hl === 3 ? " on" : ""}`} {...bind(3)}>
            <title data-added>3: One seller, a new product (pinch point after diamond 3)</title>
            <circle cx="1030" cy="150" r="22" fill="#f2c14e" stroke="#1f3347" strokeWidth="3" />
            <text x="1030" y="157" textAnchor="middle" fontFamily="Fraunces" fontWeight="800" fontSize="19" fill="#1f3347">3</text>
            <rect x="948" y="278" width="164" height="56" rx="16" fill="#fff" stroke="#1f3347" strokeWidth="2.5" />
            <text x="1030" y="302" textAnchor="middle" fontFamily="Fraunces" fontWeight="800" fontSize="17" fill="#1f3347">One seller,</text>
            <text x="1030" y="323" textAnchor="middle" fontFamily="Fraunces" fontWeight="800" fontSize="17" fill="#1f3347">a new product</text>
            <line x1="1030" y1="174" x2="1030" y2="278" stroke="#1f3347" strokeWidth="2.5" />
          </g>
          <path d="M1054 150 H 1116" stroke="#1f3347" strokeWidth="3" />
          <path d="M1108 142 L 1120 150 L 1108 158" fill="none" stroke="#1f3347" strokeWidth="3" strokeLinejoin="round" />
          <text x="1090" y="128" textAnchor="middle" fontFamily="Caveat" fontWeight="700" fontSize="22" fill="#e2685a">build!</text>
        </svg>
      </div>
      {" "}
      <div style={{ display: "flex", alignItems: "center", gap: "18px", marginTop: "40px", position: "relative", zIndex: "1" }}>
        <b style={{ fontFamily: "Fraunces", fontSize: "19px" }}>The one insight we carried through:</b>
        {" "}
        <span className="hand" style={{ fontSize: "25px", color: "var(--coral)" }}>AI drifts to the average answer, so play first and measure the distance</span>
      </div>
      {" "}
      <div className="foot">
        <span>
          <b>Synthetic Shark Tank</b>
          {" "}· MGMT6114 Creative Idea Generation with AI
        </span>
        <span>01 / 07</span>
      </div>
    </section>
  );
}
