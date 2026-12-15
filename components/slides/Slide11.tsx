import ConceptGrid from "./ConceptGrid";

/** Appendix concept cards: click a card for a focus state; source links open in a new tab. */
export default function Slide11() {
  return (
    <section className="slide">
      <div className="tag">
        <i>A1</i>
        Appendix{" "}
        <span className="ct">· frame and play</span>
      </div>
      {" "}
      <h1 style={{ fontSize: "40px" }}>
        Where ideas{" "}
        <em>start</em>
      </h1>
      {" "}
      <ConceptGrid style={{ gridTemplateColumns: "repeat(3,1fr)", gridAutoRows: "1fr", gap: "18px 20px", marginTop: "16px", height: "500px" }}>
        <div className="card c-white" tabIndex={0} style={{ padding: "12px 15px 10px", display: "flex", flexDirection: "column", boxShadow: "4px 5px 0 var(--ink)" }}>
          <div style={{ display: "flex", gap: "11px", alignItems: "center" }}>
            <div style={{ width: "52px", height: "52px", borderRadius: "14px", background: "var(--aqua)", border: "2.5px solid var(--ink)", flex: "none", display: "grid", placeItems: "center" }}>
              <svg viewBox="0 0 60 60" width="42" height="42">
                <polygon points="4,30 17,14 30,30 17,46" fill="#9edbd5" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                <polygon points="30,30 43,14 56,30 43,46" fill="#a9d2f0" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
              </svg>
            </div>
            <h3 aria-level={2} style={{ fontSize: "19px", lineHeight: "1.1" }}>Double Diamond</h3>
          </div>
          {" "}
          <p style={{ fontSize: "15px", lineHeight: "1.38", marginTop: "10px" }}>
            <b>What:</b>
            {" "}Two rounds of opening up, then narrowing down: discover, define, develop, deliver.
          </p>
          {" "}
          <p style={{ fontSize: "15px", lineHeight: "1.38", marginTop: "6px" }}>
            <b>In our platform:</b>
            {" "}How we planned the project (three diamonds) and how the six steps are laid out.
          </p>
          {" "}
          <div style={{ marginTop: "auto", paddingTop: "7px", fontSize: "13px", color: "var(--muted)", fontStyle: "italic", borderTop: "1.5px dashed #cfc6b3" }}>Design Council (2005)</div>
        </div>
        <div className="card c-white" tabIndex={0} style={{ padding: "12px 15px 10px", display: "flex", flexDirection: "column", boxShadow: "4px 5px 0 var(--ink)" }}>
          <div style={{ display: "flex", gap: "11px", alignItems: "center" }}>
            <div style={{ width: "52px", height: "52px", borderRadius: "14px", background: "var(--belly)", border: "2.5px solid var(--ink)", flex: "none", display: "grid", placeItems: "center" }}>
              <svg viewBox="0 0 60 60" width="42" height="42">
                <circle cx="30" cy="30" r="20" fill="#fff1dc" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                <circle cx="30.015926534214664" cy="10.000006341363306" r="5" fill="#f2c14e" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                <circle cx="49.02581736074821" cy="23.834103977891623" r="5" fill="#f2c14e" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                <circle cx="41.74401647616065" cy="46.188825683404815" r="5" fill="#f2c14e" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                <circle cx="18.233211875887253" cy="46.17228175744657" r="5" fill="#f2c14e" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                <circle cx="10.982879029511064" cy="23.807334177126137" r="5" fill="#f2c14e" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
              </svg>
            </div>
            <h3 aria-level={2} style={{ fontSize: "19px", lineHeight: "1.1" }}>Design thinking</h3>
          </div>
          {" "}
          <p style={{ fontSize: "15px", lineHeight: "1.38", marginTop: "10px" }}>
            <b>What:</b>
            {" "}Start from the user’s need, then prototype and test early and often.
          </p>
          {" "}
          <p style={{ fontSize: "15px", lineHeight: "1.38", marginTop: "6px" }}>
            <b>In our platform:</b>
            {" "}The Brief starts from the owner’s problem; every idea becomes a mock-up before it is judged.
          </p>
          {" "}
          <div style={{ marginTop: "auto", paddingTop: "7px", fontSize: "13px", color: "var(--muted)", fontStyle: "italic", borderTop: "1.5px dashed #cfc6b3" }}>
            Brown (2009),{" "}
            <i>Change by Design</i>
          </div>
        </div>
        <div className="card c-white" tabIndex={0} style={{ padding: "12px 15px 10px", display: "flex", flexDirection: "column", boxShadow: "4px 5px 0 var(--ink)" }}>
          <div style={{ display: "flex", gap: "11px", alignItems: "center" }}>
            <div style={{ width: "52px", height: "52px", borderRadius: "14px", background: "var(--blush)", border: "2.5px solid var(--ink)", flex: "none", display: "grid", placeItems: "center" }}>
              <svg viewBox="0 0 60 60" width="42" height="42">
                <rect x="10" y="10" width="40" height="40" rx="9" fill="#f7b8b8" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                <circle cx="21" cy="21" r="3.5" fill="#1f3347" />
                <circle cx="39" cy="39" r="3.5" fill="#1f3347" />
                <circle cx="30" cy="30" r="3.5" fill="#1f3347" />
                <circle cx="39" cy="21" r="3.5" fill="#1f3347" />
                <circle cx="21" cy="39" r="3.5" fill="#1f3347" />
              </svg>
            </div>
            <h3 aria-level={2} style={{ fontSize: "19px", lineHeight: "1.1" }}>Play, the “technology of foolishness”</h3>
          </div>
          {" "}
          <p style={{ fontSize: "15px", lineHeight: "1.38", marginTop: "10px" }}>
            <b>What:</b>
            {" "}Suspend the rules for a while, to explore goals you would normally reject.
          </p>
          {" "}
          <p style={{ fontSize: "15px", lineHeight: "1.38", marginTop: "6px" }}>
            <b>In our platform:</b>
            {" "}Step 2: what-if cards before any idea, so play comes first.
          </p>
          {" "}
          <div style={{ marginTop: "auto", paddingTop: "7px", fontSize: "13px", color: "var(--muted)", fontStyle: "italic", borderTop: "1.5px dashed #cfc6b3" }}>March (1971/1988); Mainemelis & Ronson (2006)</div>
        </div>
        <div className="card c-white" tabIndex={0} style={{ padding: "12px 15px 10px", display: "flex", flexDirection: "column", boxShadow: "4px 5px 0 var(--ink)" }}>
          <div style={{ display: "flex", gap: "11px", alignItems: "center" }}>
            <div style={{ width: "52px", height: "52px", borderRadius: "14px", background: "var(--gold)", border: "2.5px solid var(--ink)", flex: "none", display: "grid", placeItems: "center" }}>
              <svg viewBox="0 0 60 60" width="42" height="42">
                <circle cx="10" cy="44" r="5" fill="#f2c14e" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                <path d="M14 41 Q 30 30 50 12" fill="none" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                <path d="M15 44 H 52" fill="none" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                <path d="M14 47 Q 32 50 50 56" fill="none" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" strokeDasharray="4 4" />
              </svg>
            </div>
            <h3 aria-level={2} style={{ fontSize: "19px", lineHeight: "1.1" }}>Three kinds of creativity</h3>
          </div>
          {" "}
          <p style={{ fontSize: "15px", lineHeight: "1.38", marginTop: "10px" }}>
            <b>What:</b>
            {" "}Combine known ideas, explore a space, or transform the space itself.
          </p>
          {" "}
          <p style={{ fontSize: "15px", lineHeight: "1.38", marginTop: "6px" }}>
            <b>In our platform:</b>
            {" "}Ideas are pushed past combining towards exploring and transforming.
          </p>
          {" "}
          <div style={{ marginTop: "auto", paddingTop: "7px", fontSize: "13px", color: "var(--muted)", fontStyle: "italic", borderTop: "1.5px dashed #cfc6b3" }}>Boden (2010)</div>
        </div>
        <div className="card c-white" tabIndex={0} style={{ padding: "12px 15px 10px", display: "flex", flexDirection: "column", boxShadow: "4px 5px 0 var(--ink)" }}>
          <div style={{ display: "flex", gap: "11px", alignItems: "center" }}>
            <div style={{ width: "52px", height: "52px", borderRadius: "14px", background: "var(--lav)", border: "2.5px solid var(--ink)", flex: "none", display: "grid", placeItems: "center" }}>
              <svg viewBox="0 0 60 60" width="42" height="42">
                <path d="M4 50 C 18 50, 20 12, 30 12 C 40 12, 42 50, 56 50" fill="#c9c3f3" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                <path d="M8 24 L 22 30 M52 24 L 38 30" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                <circle cx="30" cy="12" r="3.5" fill="#e2685a" />
              </svg>
            </div>
            <h3 aria-level={2} style={{ fontSize: "19px", lineHeight: "1.1" }}>Regression to the mean</h3>
          </div>
          {" "}
          <p style={{ fontSize: "15px", lineHeight: "1.38", marginTop: "10px" }}>
            <b>What:</b>
            {" "}AI ideas cluster round the average, and look alike across users.
          </p>
          {" "}
          <p style={{ fontSize: "15px", lineHeight: "1.38", marginTop: "6px" }}>
            <b>In our platform:</b>
            {" "}Why we measure novelty against a plain chatbot and steer away from it.
          </p>
          {" "}
          <div style={{ marginTop: "auto", paddingTop: "7px", fontSize: "13px", color: "var(--muted)", fontStyle: "italic", borderTop: "1.5px dashed #cfc6b3" }}>Meincke, Nave & Terwiesch (2025); Doshi & Hauser (2024)</div>
        </div>
        <div className="card c-white" tabIndex={0} style={{ padding: "12px 15px 10px", display: "flex", flexDirection: "column", boxShadow: "4px 5px 0 var(--ink)" }}>
          <div style={{ display: "flex", gap: "11px", alignItems: "center" }}>
            <div style={{ width: "52px", height: "52px", borderRadius: "14px", background: "var(--gold)", border: "2.5px solid var(--ink)", flex: "none", display: "grid", placeItems: "center" }}>
              <svg viewBox="0 0 60 60" width="42" height="42">
                <rect x="14" y="6" width="32" height="46" rx="6" fill="#fff" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" transform="rotate(-8 30 30)" />
                <path d="M30 18 l4 9 10 1 -8 6 3 10 -9 -6 -9 6 3 -10 -8 -6 10 -1z" fill="#f2c14e" stroke="#1f3347" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
              </svg>
            </div>
            <h3 aria-level={2} style={{ fontSize: "19px", lineHeight: "1.1" }}>Wild-card prompts</h3>
          </div>
          {" "}
          <p style={{ fontSize: "15px", lineHeight: "1.38", marginTop: "10px" }}>
            <b>What:</b>
            {" "}Odd, eccentric prompts can give better results than sensible ones.
          </p>
          {" "}
          <p style={{ fontSize: "15px", lineHeight: "1.38", marginTop: "6px" }}>
            <b>In our platform:</b>
            {" "}The wild card on Step 2, next to the what-if cards.
          </p>
          {" "}
          <div style={{ marginTop: "auto", paddingTop: "7px", fontSize: "13px", color: "var(--muted)", fontStyle: "italic", borderTop: "1.5px dashed #cfc6b3" }}>Battle & Gollapudi (2024)</div>
        </div>
      </ConceptGrid>
      {" "}
      <div className="foot">
        <span>
          <b>Synthetic Shark Tank</b>
          {" "}· Appendix: the concepts behind it
        </span>
        <span>A1 / A5</span>
      </div>
    </section>
  );
}
