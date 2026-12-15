"use client";

import { useEffect, useState } from "react";
import { useSlide } from "@/components/deck/SlideContext";
import ReplayButton from "./ReplayButton";
import SnarksFin from "./SnarksFin";

type Group = "ai" | "us";
type Tip = { x: number; y: number; group: Group };

const TOTAL = 21;
const COUNT_DELAY = 200; // ms: matches the first D/V/F bar (see .a-bar in globals.css)
const COUNT_MS = 1100;

const GROUP_STYLE: Record<Group, { label: string; color: string; width: number }> = {
  ai: { label: "Human + AI chat", color: "#8a5cd6", width: 92 },
  us: { label: "Our platform", color: "#3a56d0", width: 76 },
};

/** Hover label for an Ideate dot (repeats the legend wording; screen only). */
function Tooltip({ x, y, group }: Tip) {
  const { label, color, width } = GROUP_STYLE[group];
  const cx = Math.min(Math.max(x, 26 + width / 2 + 2), 286 - width / 2 - 2);
  const top = y - 30 < 9 ? y + 11 : y - 30;
  return (
    <g pointerEvents="none" data-added>
      <rect x={cx - width / 2} y={top} width={width} height="19" rx="9.5" fill="#fff" stroke={color} strokeWidth="2" />
      <text x={cx} y={top + 13.5} textAnchor="middle" fontFamily="Figtree" fontWeight="800" fontSize="11" fill={color}>
        {label}
      </text>
    </g>
  );
}

/** 04 · The process: Ideate hover labels + legend toggles, animated score bars, total counts up to 21. */
export default function Slide06() {
  const { active, playKey } = useSlide();
  const [show, setShow] = useState<Record<Group, boolean>>({ ai: true, us: true });
  const [tip, setTip] = useState<Tip | null>(null);
  const [total, setTotal] = useState(TOTAL);

  // Count the Evaluate total up from 0 each time the slide opens or Replay is pressed.
  useEffect(() => {
    if (!active) return;
    let raf = 0;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      raf = requestAnimationFrame(() => setTotal(TOTAL));
      return () => cancelAnimationFrame(raf);
    }
    const start = performance.now() + COUNT_DELAY;
    const tick = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - start) / COUNT_MS));
      setTotal(Math.round(TOTAL * (1 - Math.pow(1 - t, 3))));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const done = () => {
      cancelAnimationFrame(raf);
      setTotal(TOTAL);
    };
    window.addEventListener("beforeprint", done);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("beforeprint", done);
      setTotal(TOTAL);
    };
  }, [active, playKey]);

  const tipOn = (group: Group) => (e: React.MouseEvent<SVGGElement>) => {
    const el = e.target as SVGGraphicsElement;
    if (!el.classList.contains("pt")) return;
    const b = el.getBBox();
    setTip({ x: b.x + b.width / 2, y: b.y + b.height / 2, group });
  };
  const tipOff = () => setTip(null);

  const toggle = (g: Group) => {
    setShow((s) => ({ ...s, [g]: !s[g] }));
    setTip(null);
  };
  const legend = (g: Group) => ({
    className: `legend${show[g] ? "" : " off"}`,
    role: "button",
    tabIndex: 0,
    "aria-pressed": show[g],
    onClick: () => toggle(g),
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggle(g);
      }
    },
  });

  return (
    <section className="slide">
      <div className="tag">
        <i>04</i>
        The process{" "}
        <span className="ct">· the big picture</span>
      </div>
      {" "}
      <h1>
        Ideate, then{" "}
        <em>prototype</em>
        , then evaluate
      </h1>
      {" "}
      <div className="grid" style={{ gridTemplateColumns: "1.25fr 1fr 1fr", gap: "22px", marginTop: "40px", alignItems: "stretch" }}>
        <div className="card c-aqua" style={{ padding: "12px 16px" }}>
          <div className="lbl" style={{ color: "var(--ink)" }}>1 · Ideate</div>
          {" "}
          <div style={{ display: "flex", flexDirection: "column", gap: "7px" }}>
            <div className="card c-white" style={{ padding: "6px 12px", boxShadow: "3px 3px 0 var(--ink)", borderRadius: "14px" }}>
              <b>Brief</b>
              {" "}
              <span style={{ fontSize: "14px" }}>· 5 questions frame the problem</span>
            </div>
            {" "}
            <div className="card c-white" style={{ padding: "6px 12px", boxShadow: "3px 3px 0 var(--ink)", borderRadius: "14px" }}>
              <b>Play</b>
              {" "}
              <span style={{ fontSize: "14px" }}>· a what-if card before any idea</span>
            </div>
            {" "}
            <div className="card c-white" style={{ padding: "6px 12px", boxShadow: "3px 3px 0 var(--ink)", borderRadius: "14px" }}>
              <b>Ideas</b>
              {" "}
              <span style={{ fontSize: "14px" }}>· a mind map, pushed to novelty</span>
            </div>
          </div>
          {" "}
          <div className="shot" style={{ marginTop: "10px", padding: "6px 6px 2px" }}>
            <svg viewBox="0 0 380 184" style={{ display: "block", width: "100%", height: "auto" }} className="chart">
              <rect x="26" y="8" width="130.0" height="78.0" fill="#eef0fb" />
              <rect x="156.0" y="8" width="130.0" height="78.0" fill="#e3f4e6" />
              <rect x="26" y="86.0" width="130.0" height="78.0" fill="#f3f1ec" />
              <rect x="156.0" y="86.0" width="130.0" height="78.0" fill="#fcf1de" />
              <rect x="26" y="8" width="260" height="156" fill="none" stroke="#1f3347" strokeWidth="2" />
              <line x1="156.0" y1="8" x2="156.0" y2="164" stroke="#5b6b78" strokeDasharray="4 3" />
              <line x1="26" y1="86.0" x2="286" y2="86.0" stroke="#5b6b78" strokeDasharray="4 3" />
              <text x="280" y="157" textAnchor="end" fontFamily="Figtree" fontWeight="800" fontSize="11" fill="#5b6b78">Novel</text>
              <text x="280" y="23" textAnchor="end" fontFamily="Figtree" fontWeight="800" fontSize="11" fill="#2e7d4f">Novel + practical</text>
              <text x="32" y="23" fontFamily="Figtree" fontWeight="800" fontSize="11" fill="#6b4fb0">Practical, but obvious</text>
              <g className={`grp${show.ai ? "" : " off"}`} onMouseOver={tipOn("ai")} onMouseOut={tipOff} onClick={tipOn("ai")}>
                <rect className="pt" x="61.099999999999994" y="43.58" width="13" height="13" transform="rotate(45 67.6 50.08)" fill="#8a5cd6" stroke="#fff" strokeWidth="1.5" />
                <rect className="pt" x="76.7" y="52.94" width="13" height="13" transform="rotate(45 83.2 59.44)" fill="#8a5cd6" stroke="#fff" strokeWidth="1.5" />
                <rect className="pt" x="87.1" y="37.34" width="13" height="13" transform="rotate(45 93.6 43.84)" fill="#8a5cd6" stroke="#fff" strokeWidth="1.5" />
                <rect className="pt" x="102.7" y="46.7" width="13" height="13" transform="rotate(45 109.2 53.2)" fill="#8a5cd6" stroke="#fff" strokeWidth="1.5" />
                <rect className="pt" x="71.5" y="65.42" width="13" height="13" transform="rotate(45 78.0 71.92)" fill="#8a5cd6" stroke="#fff" strokeWidth="1.5" />
                <rect className="pt" x="113.1" y="59.18000000000001" width="13" height="13" transform="rotate(45 119.6 65.68)" fill="#8a5cd6" stroke="#fff" strokeWidth="1.5" />
              </g>
              <g className={`grp${show.us ? "" : " off"}`} onMouseOver={tipOn("us")} onMouseOut={tipOff} onClick={tipOn("us")}>
                <circle className="pt" cx="202.8" cy="48.56" r="7.5" fill="#3a56d0" stroke="#fff" strokeWidth="1.8" />
                <circle className="pt" cx="223.6" cy="67.28" r="7.5" fill="#3a56d0" stroke="#fff" strokeWidth="1.8" />
                <circle className="pt" cx="244.4" cy="39.2" r="7.5" fill="#3a56d0" stroke="#fff" strokeWidth="1.8" />
                <circle className="pt" cx="260.0" cy="61.040000000000006" r="7.5" fill="#3a56d0" stroke="#fff" strokeWidth="1.8" />
                <circle className="pt" cx="213.2" cy="101.6" r="7.5" fill="#3a56d0" stroke="#fff" strokeWidth="1.8" />
                <circle className="pt" cx="249.6" cy="92.24" r="7.5" fill="#3a56d0" stroke="#fff" strokeWidth="1.8" />
                <circle className="pt" cx="270.4" cy="76.64" r="7.5" fill="#3a56d0" stroke="#fff" strokeWidth="1.8" />
              </g>
              <text x="156.0" y="180" textAnchor="middle" fontFamily="Figtree" fontWeight="700" fontSize="11.5" fill="#1f3347">More novel →</text>
              <text transform="translate(14 86.0) rotate(-90)" textAnchor="middle" fontFamily="Figtree" fontWeight="700" fontSize="11.5" fill="#1f3347">More practical →</text>
              <g {...legend("ai")}>
                <title data-added>{`Human + AI chat: ${show.ai ? "hide" : "show"} these ideas`}</title>
                <rect className="legend-hit" x="296" y="24" width="80" height="36" rx="6" fill="transparent" />
                <rect x="301" y="34" width="12" height="12" transform="rotate(45 307 40)" fill="#8a5cd6" />
                <text x="320" y="38" fontFamily="Figtree" fontWeight="800" fontSize="12.5" fill="#8a5cd6">Human +</text>
                <text x="320" y="53" fontFamily="Figtree" fontWeight="800" fontSize="12.5" fill="#8a5cd6">AI chat</text>
              </g>
              <g {...legend("us")}>
                <title data-added>{`Our platform: ${show.us ? "hide" : "show"} these ideas`}</title>
                <rect className="legend-hit" x="296" y="82" width="80" height="36" rx="6" fill="transparent" />
                <circle cx="307" cy="98" r="7.5" fill="#3a56d0" />
                <text x="320" y="96" fontFamily="Figtree" fontWeight="800" fontSize="12.5" fill="#3a56d0">Our</text>
                <text x="320" y="111" fontFamily="Figtree" fontWeight="800" fontSize="12.5" fill="#3a56d0">platform</text>
              </g>
              {tip && <Tooltip {...tip} />}
            </svg>
          </div>
        </div>
        {" "}
        <div className="card c-sea" style={{ padding: "12px 16px" }}>
          <div className="lbl" style={{ color: "var(--ink)" }}>2 · Prototype</div>
          {" "}
          <p className="mini">
            A printable{" "}
            <b>3D mock-up</b>
            {" "}of each kept idea, with the parts to print, scored on{" "}
            <b>usability, practicality and aesthetics</b>
            .
          </p>
          {" "}
          <div className="shot" style={{ marginTop: "10px", padding: "0 8px 6px" }}>
            <svg viewBox="0 0 300 262" style={{ display: "block", width: "100%", height: "auto" }}>
              <defs>
                <pattern id="gr" width="16" height="16" patternUnits="userSpaceOnUse">
                  <path d="M16 0H0V16" fill="none" stroke="#dfe7ef" strokeWidth="1" />
                </pattern>
              </defs>
              <rect x="0" y="0" width="300" height="140" fill="url(#gr)" />
              <ellipse cx="150" cy="118" rx="92" ry="12" fill="#1f3347" opacity=".12" />
              <circle cx="66" cy="74" r="20" fill="none" stroke="#9aa6b2" strokeWidth="7" />
              <circle cx="66" cy="74" r="20" fill="none" stroke="#1f3347" strokeWidth="2" />
              <rect x="74" y="58" width="150" height="56" rx="28" fill="#2c4373" stroke="#1f3347" strokeWidth="2.5" />
              <rect x="74" y="48" width="150" height="56" rx="28" fill="#4a6aa8" stroke="#1f3347" strokeWidth="2.5" />
              <rect x="88" y="54" width="70" height="10" rx="5" fill="#fff" opacity=".22" />
              <rect x="128" y="62" width="62" height="28" rx="14" fill="#c95547" stroke="#1f3347" strokeWidth="2" />
              <rect x="128" y="58" width="62" height="28" rx="14" fill="#f0897a" stroke="#1f3347" strokeWidth="2" />
              <path d="M248 44 a26 26 0 1 1 -8 -16" fill="none" stroke="#3f86c4" strokeWidth="3" strokeLinecap="round" />
              <path d="M236 20 l6 9 l-10 2" fill="none" stroke="#3f86c4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              <text x="232" y="50" textAnchor="middle" fontFamily="Figtree" fontWeight="800" fontSize="11" fill="#3f86c4">3D</text>
              <rect x="6" y="8" width="118" height="22" rx="11" fill="#fff" stroke="#1f3347" strokeWidth="2" />
              <text x="65" y="23" textAnchor="middle" fontFamily="Figtree" fontWeight="800" fontSize="11" fill="#1f3347">STL · ready to print</text>
              <text x="150" y="134" textAnchor="middle" fontFamily="Caveat" fontWeight="700" fontSize="17" fill="#1f3347">your idea, as a part you can print</text>
              <text x="6" y="171" fontFamily="Figtree" fontWeight="800" fontSize="14" fill="#1f3347">Usability</text>
              <rect x="104" y="159" width="150" height="16" rx="8" fill="#fff" stroke="#1f3347" strokeWidth="2" />
              <rect className="a-bar" style={{ "--i": 0 }} x="104" y="159" width="105.0" height="16" rx="8" fill="#9edbd5" stroke="#1f3347" strokeWidth="2" />
              <text x="296" y="172" textAnchor="end" fontFamily="Fraunces" fontWeight="800" fontSize="16" fill="#1f3347">
                7
                <tspan fontSize="11" fill="#5b6b78">/10</tspan>
              </text>
              <text x="6" y="206" fontFamily="Figtree" fontWeight="800" fontSize="14" fill="#1f3347">Practicality</text>
              <rect x="104" y="194" width="150" height="16" rx="8" fill="#fff" stroke="#1f3347" strokeWidth="2" />
              <rect className="a-bar" style={{ "--i": 1 }} x="104" y="194" width="120.0" height="16" rx="8" fill="#a9d2f0" stroke="#1f3347" strokeWidth="2" />
              <text x="296" y="207" textAnchor="end" fontFamily="Fraunces" fontWeight="800" fontSize="16" fill="#1f3347">
                8
                <tspan fontSize="11" fill="#5b6b78">/10</tspan>
              </text>
              <text x="6" y="241" fontFamily="Figtree" fontWeight="800" fontSize="14" fill="#1f3347">Aesthetics</text>
              <rect x="104" y="229" width="150" height="16" rx="8" fill="#fff" stroke="#1f3347" strokeWidth="2" />
              <rect className="a-bar" style={{ "--i": 2 }} x="104" y="229" width="120.0" height="16" rx="8" fill="#f2c14e" stroke="#1f3347" strokeWidth="2" />
              <text x="296" y="242" textAnchor="end" fontFamily="Fraunces" fontWeight="800" fontSize="16" fill="#1f3347">
                8
                <tspan fontSize="11" fill="#5b6b78">/10</tspan>
              </text>
            </svg>
          </div>
        </div>
        {" "}
        <div className="card c-blush" style={{ padding: "12px 16px" }}>
          <div className="lbl" style={{ color: "var(--ink)" }}>3 · Evaluate</div>
          {" "}
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", margin: "2px 0 4px" }}>
            <img src="/assets/parks.png" style={{ width: "56px" }} alt="Parks, the retail Shark" />
            <img src="/assets/bucks.png" style={{ width: "60px" }} alt="Bucks, the money Shark" />
            <img src="/assets/sparks.png" style={{ width: "56px" }} alt="Sparks, the brand Shark" />
            <SnarksFin width="46" style={{ display: "block" }} />
          </div>
          {" "}
          <p className="mini">
            Four{" "}
            <b>Sharks</b>
            {" "}score{" "}
            <b>D, V, F</b>
            {" "}out of 30 and show where they disagree.
          </p>
          {" "}
          <p className="mini" style={{ marginTop: "4px" }}>
            Then the{" "}
            <b>launch plan</b>
            {" "}with gates, the{" "}
            <b>BMC</b>
            {" "}and the files to print.
          </p>
          {" "}
          <div className="shot" style={{ marginTop: "8px", padding: "6px 8px 4px" }}>
            <svg viewBox="0 0 300 150" style={{ display: "block", width: "100%", height: "auto" }}>
              <text x="8" y="22" fontFamily="Fraunces" fontWeight="800" fontSize="17" fill="#1f3347">Your idea</text>
              <text x="292" y="24" textAnchor="end" fontFamily="Fraunces" fontWeight="800" fontSize="22" fill="#1f3347">
                {total}
                <tspan fontSize="12" fill="#5b6b78">{" "}/ 30</tspan>
              </text>
              <circle cx="18" cy="46" r="10" fill="#9edbd5" stroke="#1f3347" strokeWidth="2" />
              <text x="18" y="50.5" textAnchor="middle" fontFamily="Figtree" fontWeight="800" fontSize="12" fill="#1f3347">D</text>
              <text x="36" y="51" fontFamily="Figtree" fontWeight="700" fontSize="13" fill="#1f3347">Desirability</text>
              <rect x="122" y="39" width="140" height="14" rx="7" fill="#fff" stroke="#1f3347" strokeWidth="2" />
              <rect className="a-bar" style={{ "--i": 0 }} x="122" y="39" width="112.0" height="14" rx="7" fill="#9edbd5" stroke="#1f3347" strokeWidth="2" />
              <text x="292" y="51" textAnchor="end" fontFamily="Fraunces" fontWeight="800" fontSize="14" fill="#1f3347">8</text>
              <circle cx="18" cy="74" r="10" fill="#a9d2f0" stroke="#1f3347" strokeWidth="2" />
              <text x="18" y="78.5" textAnchor="middle" fontFamily="Figtree" fontWeight="800" fontSize="12" fill="#1f3347">V</text>
              <text x="36" y="79" fontFamily="Figtree" fontWeight="700" fontSize="13" fill="#1f3347">Viability</text>
              <rect x="122" y="67" width="140" height="14" rx="7" fill="#fff" stroke="#1f3347" strokeWidth="2" />
              <rect className="a-bar" style={{ "--i": 1 }} x="122" y="67" width="98.0" height="14" rx="7" fill="#a9d2f0" stroke="#1f3347" strokeWidth="2" />
              <text x="292" y="79" textAnchor="end" fontFamily="Fraunces" fontWeight="800" fontSize="14" fill="#1f3347">7</text>
              <circle cx="18" cy="102" r="10" fill="#f7b8b8" stroke="#1f3347" strokeWidth="2" />
              <text x="18" y="106.5" textAnchor="middle" fontFamily="Figtree" fontWeight="800" fontSize="12" fill="#1f3347">F</text>
              <text x="36" y="107" fontFamily="Figtree" fontWeight="700" fontSize="13" fill="#1f3347">Feasibility</text>
              <rect x="122" y="95" width="140" height="14" rx="7" fill="#fff" stroke="#1f3347" strokeWidth="2" />
              <rect className="a-bar" style={{ "--i": 2 }} x="122" y="95" width="84.0" height="14" rx="7" fill="#f7b8b8" stroke="#1f3347" strokeWidth="2" />
              <text x="292" y="107" textAnchor="end" fontFamily="Fraunces" fontWeight="800" fontSize="14" fill="#1f3347">6</text>
              <rect x="6" y="122" width="200" height="22" rx="11" fill="#fff6e3" stroke="#1f3347" strokeWidth="2" />
              <text x="106" y="137" textAnchor="middle" fontFamily="Figtree" fontWeight="800" fontSize="11" fill="#c95547">⚠ Snarks disagrees on F</text>
            </svg>
          </div>
        </div>
      </div>
      {" "}
      <div style={{ display: "flex", alignItems: "center", gap: "20px", marginTop: "30px", position: "relative", zIndex: "1" }}>
        <b style={{ fontFamily: "Fraunces", fontSize: "18px" }}>Human gates</b>
        {" "}
        <span className="gate">1 · confirm the brief</span>
        <span className="gate">2 · keep up to four ideas</span>
        <span className="gate">3 · crown one, or override</span>
        {" "}
        <span className="hand" style={{ fontSize: "21px", marginLeft: "auto", color: "var(--coral)" }}>↻ rework the weakest point, judged again</span>
      </div>
      {" "}
      <ReplayButton />
      <div className="foot">
        <span>
          <b>Synthetic Shark Tank</b>
          {" "}· MGMT6114 Creative Idea Generation with AI
        </span>
        <span>04 / 07</span>
      </div>
    </section>
  );
}
