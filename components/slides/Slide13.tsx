import ConceptGrid from "./ConceptGrid";

/** Appendix concept cards: click a card for a focus state; source links open in a new tab. */
export default function Slide13() {
  return (
    <section className="slide">
      <div className="tag">
        <i>A3</i>
        Appendix{" "}
        <span className="ct">· judge and build</span>
      </div>
      {" "}
      <h1 style={{ fontSize: "40px" }}>
        How ideas get{" "}
        <em>judged and built</em>
      </h1>
      {" "}
      <ConceptGrid style={{ gridTemplateColumns: "repeat(3,1fr)", gridAutoRows: "1fr", gap: "18px 20px", marginTop: "16px", height: "500px" }}>
        <div className="card c-white" tabIndex={0} style={{ padding: "12px 15px 10px", display: "flex", flexDirection: "column", boxShadow: "4px 5px 0 var(--ink)" }}>
          <div style={{ display: "flex", gap: "11px", alignItems: "center" }}>
            <div style={{ width: "52px", height: "52px", borderRadius: "14px", background: "var(--aqua)", border: "2.5px solid var(--ink)", flex: "none", display: "grid", placeItems: "center" }}>
              <svg viewBox="0 0 60 60" width="42" height="42">
                <circle cx="22" cy="24" r="13" fill="#9edbd5" fillOpacity=".85" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                <circle cx="38" cy="24" r="13" fill="#a9d2f0" fillOpacity=".85" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                <circle cx="30" cy="38" r="13" fill="#f7b8b8" fillOpacity=".85" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
              </svg>
            </div>
            <h3 aria-level={2} style={{ fontSize: "19px", lineHeight: "1.1" }}>Desirability, Viability, Feasibility</h3>
          </div>
          {" "}
          <p style={{ fontSize: "15px", lineHeight: "1.38", marginTop: "10px" }}>
            <b>What:</b>
            {" "}Do people want it? Does it make money? Can it be built?
          </p>
          {" "}
          <p style={{ fontSize: "15px", lineHeight: "1.38", marginTop: "6px" }}>
            <b>In our platform:</b>
            {" "}The Sharks score each idea on D, V and F, out of 30.
          </p>
          {" "}
          <div style={{ marginTop: "auto", paddingTop: "7px", fontSize: "13px", color: "var(--muted)", fontStyle: "italic", borderTop: "1.5px dashed #cfc6b3" }}>IDEO; Brown (2009)</div>
        </div>
        <div className="card c-white" tabIndex={0} style={{ padding: "12px 15px 10px", display: "flex", flexDirection: "column", boxShadow: "4px 5px 0 var(--ink)" }}>
          <div style={{ display: "flex", gap: "11px", alignItems: "center" }}>
            <div style={{ width: "52px", height: "52px", borderRadius: "14px", background: "var(--sea)", border: "2.5px solid var(--ink)", flex: "none", display: "grid", placeItems: "center" }}>
              <svg viewBox="0 0 60 60" width="42" height="42">
                <rect x="8" y="30" width="11" height="22" rx="3" fill="#9edbd5" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                <rect x="24" y="16" width="11" height="36" rx="3" fill="#a9d2f0" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                <rect x="40" y="22" width="11" height="30" rx="3" fill="#f2c14e" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
              </svg>
            </div>
            <h3 aria-level={2} style={{ fontSize: "19px", lineHeight: "1.1" }}>Usability, practicality, aesthetics</h3>
          </div>
          {" "}
          <p style={{ fontSize: "15px", lineHeight: "1.38", marginTop: "10px" }}>
            <b>What:</b>
            {" "}Easy to use, works in real life, and pleasing to look at.
          </p>
          {" "}
          <p style={{ fontSize: "15px", lineHeight: "1.38", marginTop: "6px" }}>
            <b>In our platform:</b>
            {" "}Step 4 scores every 3D mock-up on these three, out of 10.
          </p>
          {" "}
          <div style={{ marginTop: "auto", paddingTop: "7px", fontSize: "13px", color: "var(--muted)", fontStyle: "italic", borderTop: "1.5px dashed #cfc6b3" }}>Norman (2004); MGMT6114 Lecture 8</div>
        </div>
        <div className="card c-white" tabIndex={0} style={{ padding: "12px 15px 10px", display: "flex", flexDirection: "column", boxShadow: "4px 5px 0 var(--ink)" }}>
          <div style={{ display: "flex", gap: "11px", alignItems: "center" }}>
            <div style={{ width: "52px", height: "52px", borderRadius: "14px", background: "var(--blush)", border: "2.5px solid var(--ink)", flex: "none", display: "grid", placeItems: "center" }}>
              <svg viewBox="0 0 60 60" width="42" height="42">
                <path d="M12 46 Q 24 14 48 8 Q 38 28 46 46 Z" fill="#e2685a" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                <path d="M4 48 Q 12 43 20 48 T 36 48 T 52 48 T 60 48" fill="none" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
              </svg>
            </div>
            <h3 aria-level={2} style={{ fontSize: "19px", lineHeight: "1.1" }}>Shark personas</h3>
          </div>
          {" "}
          <p style={{ fontSize: "15px", lineHeight: "1.38", marginTop: "10px" }}>
            <b>What:</b>
            {" "}Judges built on real investors’ public pitch decisions and rules.
          </p>
          {" "}
          <p style={{ fontSize: "15px", lineHeight: "1.38", marginTop: "6px" }}>
            <b>In our platform:</b>
            {" "}Parks, Bucks, Sparks and Snarks; Snarks is the contrarian.
          </p>
          {" "}
          <div style={{ marginTop: "auto", paddingTop: "7px", fontSize: "13px", color: "var(--muted)", fontStyle: "italic", borderTop: "1.5px dashed #cfc6b3" }}>Our own build: 85 pitch decisions, 47 rules</div>
        </div>
        <div className="card c-white" tabIndex={0} style={{ padding: "12px 15px 10px", display: "flex", flexDirection: "column", boxShadow: "4px 5px 0 var(--ink)" }}>
          <div style={{ display: "flex", gap: "11px", alignItems: "center" }}>
            <div style={{ width: "52px", height: "52px", borderRadius: "14px", background: "var(--mint)", border: "2.5px solid var(--ink)", flex: "none", display: "grid", placeItems: "center" }}>
              <svg viewBox="0 0 60 60" width="42" height="42">
                <path d="M4 46 H 56" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                <rect x="14" y="18" width="5" height="28" fill="#1f3347" />
                <rect x="38" y="18" width="5" height="28" fill="#1f3347" />
                <path d="M19 22 H 38" stroke="#e2685a" strokeWidth="5" strokeLinecap="round" />
                <circle cx="50" cy="38" r="5" fill="#bfe6c4" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
              </svg>
            </div>
            <h3 aria-level={2} style={{ fontSize: "19px", lineHeight: "1.1" }}>Launch plan with gates</h3>
          </div>
          {" "}
          <p style={{ fontSize: "15px", lineHeight: "1.38", marginTop: "10px" }}>
            <b>What:</b>
            {" "}An 8-week plan to launch the winning idea, split into phases.
          </p>
          {" "}
          <p style={{ fontSize: "15px", lineHeight: "1.38", marginTop: "6px" }}>
            <b>In our platform:</b>
            {" "}Built in: each phase ends with a pass / fail check before the next.
          </p>
          {" "}
          <div style={{ marginTop: "auto", paddingTop: "7px", fontSize: "13px", color: "var(--muted)", fontStyle: "italic", borderTop: "1.5px dashed #cfc6b3" }}>
            Archify (tt-a1i, 2026) ·{" "}
            <a className="ext-link" href="https://github.com/tt-a1i/archify" target="_blank" rel="noopener noreferrer" style={{ fontStyle: "normal", fontWeight: "700", color: "var(--sea-d)" }}>github.com/tt-a1i/archify</a>
          </div>
        </div>
        <div className="card c-white" tabIndex={0} style={{ padding: "12px 15px 10px", display: "flex", flexDirection: "column", boxShadow: "4px 5px 0 var(--ink)" }}>
          <div style={{ display: "flex", gap: "11px", alignItems: "center" }}>
            <div style={{ width: "52px", height: "52px", borderRadius: "14px", background: "var(--gold)", border: "2.5px solid var(--ink)", flex: "none", display: "grid", placeItems: "center" }}>
              <svg viewBox="0 0 60 60" width="42" height="42">
                <rect x="6" y="12" width="48" height="36" rx="4" fill="#fff" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                <path d="M16 12 V 38 M30 12 V 38 M44 12 V 38 M6 38 H 54 M30 38 V 48 M16 25 H 30 M44 25 H 54" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                <rect x="30" y="12" width="14" height="26" fill="#f2c14e" opacity=".6" />
              </svg>
            </div>
            <h3 aria-level={2} style={{ fontSize: "19px", lineHeight: "1.1" }}>Business Model Canvas</h3>
          </div>
          {" "}
          <p style={{ fontSize: "15px", lineHeight: "1.38", marginTop: "10px" }}>
            <b>What:</b>
            {" "}Nine boxes: customers, value, channels, costs, revenue and more.
          </p>
          {" "}
          <p style={{ fontSize: "15px", lineHeight: "1.38", marginTop: "6px" }}>
            <b>In our platform:</b>
            {" "}Generated for the winning idea on the Plan step.
          </p>
          {" "}
          <div style={{ marginTop: "auto", paddingTop: "7px", fontSize: "13px", color: "var(--muted)", fontStyle: "italic", borderTop: "1.5px dashed #cfc6b3" }}>MGMT6114 Lesson 7, business models</div>
        </div>
        <div className="card c-white" tabIndex={0} style={{ padding: "12px 15px 10px", display: "flex", flexDirection: "column", boxShadow: "4px 5px 0 var(--ink)" }}>
          <div style={{ display: "flex", gap: "11px", alignItems: "center" }}>
            <div style={{ width: "52px", height: "52px", borderRadius: "14px", background: "var(--sea)", border: "2.5px solid var(--ink)", flex: "none", display: "grid", placeItems: "center" }}>
              <svg viewBox="0 0 60 60" width="42" height="42">
                <path d="M30 8 L 52 20 L 52 42 L 30 54 L 8 42 L 8 20 Z" fill="#a9d2f0" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                <path d="M8 20 L 30 32 L 52 20 M30 32 V 54" fill="none" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
              </svg>
            </div>
            <h3 aria-level={2} style={{ fontSize: "19px", lineHeight: "1.1" }}>3D printing files</h3>
          </div>
          {" "}
          <p style={{ fontSize: "15px", lineHeight: "1.38", marginTop: "10px" }}>
            <b>What:</b>
            {" "}STL is the mesh a printer reads; OpenSCAD builds it from code.
          </p>
          {" "}
          <p style={{ fontSize: "15px", lineHeight: "1.38", marginTop: "6px" }}>
            <b>In our platform:</b>
            {" "}Each kept idea comes with parts she can print and hold.
          </p>
          {" "}
          <div style={{ marginTop: "auto", paddingTop: "7px", fontSize: "13px", color: "var(--muted)", fontStyle: "italic", borderTop: "1.5px dashed #cfc6b3" }}>
            OpenSCAD (n.d.) ·{" "}
            <a className="ext-link" href="https://openscad.org" target="_blank" rel="noopener noreferrer" style={{ fontStyle: "normal", fontWeight: "700", color: "var(--sea-d)" }}>openscad.org</a>
          </div>
        </div>
      </ConceptGrid>
      {" "}
      <div className="foot">
        <span>
          <b>Synthetic Shark Tank</b>
          {" "}· Appendix: the concepts behind it
        </span>
        <span>A3 / A5</span>
      </div>
    </section>
  );
}
