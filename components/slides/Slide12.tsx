import ConceptGrid from "./ConceptGrid";

/** Appendix concept cards: click a card for a focus state; source links open in a new tab. */
export default function Slide12() {
  return (
    <section className="slide">
      <div className="tag">
        <i>A2</i>
        Appendix{" "}
        <span className="ct">· the idea engine</span>
      </div>
      {" "}
      <h1 style={{ fontSize: "40px" }}>
        Tools that{" "}
        <em>push ideas further</em>
      </h1>
      {" "}
      <ConceptGrid style={{ gridTemplateColumns: "repeat(3,1fr)", gridAutoRows: "1fr", gap: "18px 20px", marginTop: "16px", height: "500px" }}>
        <div className="card c-white" tabIndex={0} style={{ padding: "12px 15px 10px", display: "flex", flexDirection: "column", boxShadow: "4px 5px 0 var(--ink)" }}>
          <div style={{ display: "flex", gap: "11px", alignItems: "center" }}>
            <div style={{ width: "52px", height: "52px", borderRadius: "14px", background: "var(--mint)", border: "2.5px solid var(--ink)", flex: "none", display: "grid", placeItems: "center" }}>
              <svg viewBox="0 0 60 60" width="42" height="42">
                <rect x="6" y="14" width="48" height="32" rx="10" fill="#bfe6c4" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                <text x="30" y="37" textAnchor="middle" fontFamily="Fraunces" fontWeight="800" fontSize="20" fill="#1f3347">S·C·A</text>
              </svg>
            </div>
            <h3 aria-level={2} style={{ fontSize: "19px", lineHeight: "1.1" }}>SCAMPER</h3>
          </div>
          {" "}
          <p style={{ fontSize: "15px", lineHeight: "1.38", marginTop: "10px" }}>
            <b>What:</b>
            {" "}Substitute, combine, adapt, modify, put to another use, eliminate, reverse.
          </p>
          {" "}
          <p style={{ fontSize: "15px", lineHeight: "1.38", marginTop: "6px" }}>
            <b>In our platform:</b>
            {" "}A checklist the engine uses to vary an existing product.
          </p>
          {" "}
          <div style={{ marginTop: "auto", paddingTop: "7px", fontSize: "13px", color: "var(--muted)", fontStyle: "italic", borderTop: "1.5px dashed #cfc6b3" }}>Eberle (1971), from Osborn (1953)</div>
        </div>
        <div className="card c-white" tabIndex={0} style={{ padding: "12px 15px 10px", display: "flex", flexDirection: "column", boxShadow: "4px 5px 0 var(--ink)" }}>
          <div style={{ display: "flex", gap: "11px", alignItems: "center" }}>
            <div style={{ width: "52px", height: "52px", borderRadius: "14px", background: "var(--blush)", border: "2.5px solid var(--ink)", flex: "none", display: "grid", placeItems: "center" }}>
              <svg viewBox="0 0 60 60" width="42" height="42">
                <path d="M8 22 H 46 M38 14 L 48 22 L 38 30" fill="none" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                <path d="M52 40 H 14 M22 32 L 12 40 L 22 48" fill="none" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                <circle cx="30" cy="31" r="5" fill="#e2685a" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
              </svg>
            </div>
            <h3 aria-level={2} style={{ fontSize: "19px", lineHeight: "1.1" }}>TRIZ</h3>
          </div>
          {" "}
          <p style={{ fontSize: "15px", lineHeight: "1.38", marginTop: "10px" }}>
            <b>What:</b>
            {" "}Solve a contradiction (“lighter but stronger”) instead of trading it off.
          </p>
          {" "}
          <p style={{ fontSize: "15px", lineHeight: "1.38", marginTop: "6px" }}>
            <b>In our platform:</b>
            {" "}One of the frameworks fed into idea generation.
          </p>
          {" "}
          <div style={{ marginTop: "auto", paddingTop: "7px", fontSize: "13px", color: "var(--muted)", fontStyle: "italic", borderTop: "1.5px dashed #cfc6b3" }}>Altshuller (1984)</div>
        </div>
        <div className="card c-white" tabIndex={0} style={{ padding: "12px 15px 10px", display: "flex", flexDirection: "column", boxShadow: "4px 5px 0 var(--ink)" }}>
          <div style={{ display: "flex", gap: "11px", alignItems: "center" }}>
            <div style={{ width: "52px", height: "52px", borderRadius: "14px", background: "var(--sea)", border: "2.5px solid var(--ink)", flex: "none", display: "grid", placeItems: "center" }}>
              <svg viewBox="0 0 60 60" width="42" height="42">
                <circle cx="16" cy="30" r="11" fill="#a9d2f0" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                <rect x="34" y="19" width="22" height="22" rx="4" fill="#f7b8b8" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                <path d="M26 26 H 34 M26 34 H 34" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
              </svg>
            </div>
            <h3 aria-level={2} style={{ fontSize: "19px", lineHeight: "1.1" }}>Forced analogy</h3>
          </div>
          {" "}
          <p style={{ fontSize: "15px", lineHeight: "1.38", marginTop: "10px" }}>
            <b>What:</b>
            {" "}Borrow the structure of a far-off thing and map it onto your problem.
          </p>
          {" "}
          <p style={{ fontSize: "15px", lineHeight: "1.38", marginTop: "6px" }}>
            <b>In our platform:</b>
            {" "}The engine pairs the brief with an unrelated object or setting.
          </p>
          {" "}
          <div style={{ marginTop: "auto", paddingTop: "7px", fontSize: "13px", color: "var(--muted)", fontStyle: "italic", borderTop: "1.5px dashed #cfc6b3" }}>Gentner (1983)</div>
        </div>
        <div className="card c-white" tabIndex={0} style={{ padding: "12px 15px 10px", display: "flex", flexDirection: "column", boxShadow: "4px 5px 0 var(--ink)" }}>
          <div style={{ display: "flex", gap: "11px", alignItems: "center" }}>
            <div style={{ width: "52px", height: "52px", borderRadius: "14px", background: "var(--aqua)", border: "2.5px solid var(--ink)", flex: "none", display: "grid", placeItems: "center" }}>
              <svg viewBox="0 0 60 60" width="42" height="42">
                <circle cx="10" cy="22" r="4" fill="#9edbd5" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                <circle cx="20" cy="22" r="4" fill="#a9d2f0" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                <circle cx="30" cy="22" r="4" fill="#c9c3f3" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                <circle cx="40" cy="22" r="4" fill="#f7b8b8" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                <circle cx="50" cy="22" r="4" fill="#f2c14e" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                <circle cx="10" cy="36" r="4" fill="#9edbd5" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                <circle cx="20" cy="36" r="4" fill="#a9d2f0" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                <circle cx="30" cy="36" r="4" fill="#c9c3f3" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                <circle cx="40" cy="36" r="4" fill="#f7b8b8" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                <circle cx="50" cy="36" r="4" fill="#f2c14e" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
              </svg>
            </div>
            <h3 aria-level={2} style={{ fontSize: "19px", lineHeight: "1.1" }}>Ten Types of Innovation</h3>
          </div>
          {" "}
          <p style={{ fontSize: "15px", lineHeight: "1.38", marginTop: "10px" }}>
            <b>What:</b>
            {" "}Innovation is more than product: profit model, service, channel, brand and more.
          </p>
          {" "}
          <p style={{ fontSize: "15px", lineHeight: "1.38", marginTop: "6px" }}>
            <b>In our platform:</b>
            {" "}Ideas spread across types, not only new gadgets.
          </p>
          {" "}
          <div style={{ marginTop: "auto", paddingTop: "7px", fontSize: "13px", color: "var(--muted)", fontStyle: "italic", borderTop: "1.5px dashed #cfc6b3" }}>Keeley et al. (2013)</div>
        </div>
        <div className="card c-white" tabIndex={0} style={{ padding: "12px 15px 10px", display: "flex", flexDirection: "column", boxShadow: "4px 5px 0 var(--ink)" }}>
          <div style={{ display: "flex", gap: "11px", alignItems: "center" }}>
            <div style={{ width: "52px", height: "52px", borderRadius: "14px", background: "var(--blush)", border: "2.5px solid var(--ink)", flex: "none", display: "grid", placeItems: "center" }}>
              <svg viewBox="0 0 60 60" width="42" height="42">
                <circle cx="30" cy="30" r="20" fill="#fff" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                <circle cx="30" cy="30" r="11" fill="#f7b8b8" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                <circle cx="30" cy="30" r="3.5" fill="#1f3347" />
                <path d="M12 48 L 48 12" stroke="#e2685a" strokeWidth="5" strokeLinecap="round" />
              </svg>
            </div>
            <h3 aria-level={2} style={{ fontSize: "19px", lineHeight: "1.1" }}>The “antialgorithm” skill</h3>
          </div>
          {" "}
          <p style={{ fontSize: "15px", lineHeight: "1.38", marginTop: "10px" }}>
            <b>What:</b>
            {" "}Name the obvious answer first, then avoid it, starting from a random seed.
          </p>
          {" "}
          <p style={{ fontSize: "15px", lineHeight: "1.38", marginTop: "6px" }}>
            <b>In our platform:</b>
            {" "}Built into ideation so each idea moves away from the default.
          </p>
          {" "}
          <div style={{ marginTop: "auto", paddingTop: "7px", fontSize: "13px", color: "var(--muted)", fontStyle: "italic", borderTop: "1.5px dashed #cfc6b3" }}>
            mankidev (2026) ·{" "}
            <a className="ext-link" href="https://github.com/mankidev/antialgorithm" target="_blank" rel="noopener noreferrer" style={{ fontStyle: "normal", fontWeight: "700", color: "var(--sea-d)" }}>github.com/mankidev/antialgorithm</a>
          </div>
        </div>
        <div className="card c-white" tabIndex={0} style={{ padding: "12px 15px 10px", display: "flex", flexDirection: "column", boxShadow: "4px 5px 0 var(--ink)" }}>
          <div style={{ display: "flex", gap: "11px", alignItems: "center" }}>
            <div style={{ width: "52px", height: "52px", borderRadius: "14px", background: "var(--belly)", border: "2.5px solid var(--ink)", flex: "none", display: "grid", placeItems: "center" }}>
              <svg viewBox="0 0 60 60" width="42" height="42">
                <path d="M8 44 A 22 22 0 0 1 52 44" fill="#fff1dc" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                <path d="M30 44 L 46 26" stroke="#e2685a" strokeWidth="4" strokeLinecap="round" />
                <circle cx="30" cy="44" r="4" fill="#1f3347" />
              </svg>
            </div>
            <h3 aria-level={2} style={{ fontSize: "19px", lineHeight: "1.1" }}>Novelty index</h3>
          </div>
          {" "}
          <p style={{ fontSize: "15px", lineHeight: "1.38", marginTop: "10px" }}>
            <b>What:</b>
            {" "}A 0–100 score: how far an idea sits from a plain chatbot’s answers.
          </p>
          {" "}
          <p style={{ fontSize: "15px", lineHeight: "1.38", marginTop: "6px" }}>
            <b>In our platform:</b>
            {" "}Shown on the Ideas map; our runs scored 42–100 vs 0–44 for plain AI.
          </p>
          {" "}
          <div style={{ marginTop: "auto", paddingTop: "7px", fontSize: "13px", color: "var(--muted)", fontStyle: "italic", borderTop: "1.5px dashed #cfc6b3" }}>Our own measure; see report Table 2</div>
        </div>
      </ConceptGrid>
      {" "}
      <div className="foot">
        <span>
          <b>Synthetic Shark Tank</b>
          {" "}· Appendix: the concepts behind it
        </span>
        <span>A2 / A5</span>
      </div>
    </section>
  );
}
