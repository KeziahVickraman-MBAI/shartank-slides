/** 03 · Meet our seller: the six structure steps light up in sequence when the slide opens. */
export default function Slide05() {
  return (
    <section className="slide">
      <div className="tag">
        <i>03</i>
        Meet our seller{" "}
        <span className="ct">· who it is for</span>
      </div>
      {" "}
      <h1>
        No R&D team, but she needs{" "}
        <em>the next product</em>
      </h1>
      {" "}
      <div className="grid" style={{ gridTemplateColumns: "400px 1fr", gap: "24px", marginTop: "28px", alignItems: "stretch" }}>
        <div className="card c-belly" style={{ padding: "14px 18px" }}>
          <div style={{ height: "170px", width: "170px", margin: "0 auto" }}>
            <svg viewBox="0 0 200 200" style={{ width: "100%", height: "100%", display: "block" }}>
              <g stroke="#1f3347" strokeWidth="3" strokeLinejoin="round">
                <rect x="122" y="140" width="56" height="44" rx="5" fill="#f2c14e" />
                <line x1="150" y1="140" x2="150" y2="184" />
                <rect x="132" y="108" width="40" height="32" rx="5" fill="#f7b8b8" />
                <line x1="152" y1="108" x2="152" y2="140" />
              </g>
              <path d="M52 196 Q 54 132 96 128 Q 138 132 140 196 Z" fill="#9edbd5" stroke="#1f3347" strokeWidth="3.5" strokeLinejoin="round" />
              <rect x="88" y="112" width="16" height="18" rx="6" fill="#ffe2cc" stroke="#1f3347" strokeWidth="3" />
              <path d="M60 78 Q 58 34 96 32 Q 134 34 132 78 Q 134 102 118 104 L 74 104 Q 58 102 60 78Z" fill="#3b2a2a" stroke="#1f3347" strokeWidth="3.5" />
              <circle cx="96" cy="22" r="13" fill="#3b2a2a" stroke="#1f3347" strokeWidth="3.5" />
              <ellipse cx="96" cy="78" rx="30" ry="33" fill="#ffe2cc" stroke="#1f3347" strokeWidth="3.5" />
              <path d="M66 66 Q 80 46 112 52 Q 124 56 127 66" fill="#3b2a2a" />
              <circle cx="85" cy="80" r="3.6" fill="#1f3347" />
              <circle cx="107" cy="80" r="3.6" fill="#1f3347" />
              <ellipse cx="77" cy="91" rx="5.5" ry="3.5" fill="#f7a8a8" />
              <ellipse cx="115" cy="91" rx="5.5" ry="3.5" fill="#f7a8a8" />
              <path d="M89 94 Q 96 101 103 94" fill="none" stroke="#1f3347" strokeWidth="3" strokeLinecap="round" />
              <rect x="70" y="148" width="52" height="38" rx="6" fill="#fffaf1" stroke="#1f3347" strokeWidth="3.5" transform="rotate(-8 96 167)" />
              <path d="M84 166 l8 7 l14 -14" fill="none" stroke="#3f86c4" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" transform="rotate(-8 96 167)" />
              <g stroke="#1f3347" strokeWidth="3" fill="#fffaf1">
                <g transform="translate(6,36)">
                  <circle cx="12" cy="12" r="10" />
                  <circle cx="36" cy="12" r="10" />
                  <line x1="22" y1="12" x2="26" y2="12" />
                </g>
                <g transform="translate(14,92)">
                  <rect x="0" y="0" width="22" height="34" rx="7" fill="#c9c3f3" />
                  <circle cx="11" cy="12" r="4" fill="#1f3347" stroke="none" />
                </g>
                <g transform="translate(140,30)">
                  <rect x="0" y="6" width="50" height="24" rx="10" fill="#a9d2f0" />
                  <circle cx="14" cy="18" r="5" />
                  <circle cx="36" cy="18" r="5" />
                </g>
              </g>
              <g transform="translate(150,72)">
                <circle cx="14" cy="14" r="13" fill="#f2c14e" stroke="#1f3347" strokeWidth="3" />
                <text x="14" y="21" textAnchor="middle" fontFamily="Fraunces" fontWeight="800" fontSize="19" fill="#1f3347">?</text>
              </g>
            </svg>
          </div>
          {" "}
          <h3 aria-level={2} style={{ fontSize: "20px", lineHeight: "1.15", marginTop: "6px" }}>A small e-commerce owner of AI gadgets</h3>
          {" "}
          <p className="mini">Sells AI transcribers, VR headsets and smart glasses, and needs new products to keep her store growing.</p>
          {" "}
          <div className="lbl" style={{ margin: "10px 0 3px" }}>Her pain points</div>
          {" "}
          <div className="mini">
            ✓ No R&D team to invent with
            <br />
            ✓ Must keep launching new products
            <br />
            ✓ Needs creativity, but with a{" "}
            <b>structure</b>
            <br />
            ✓ Can’t picture what the product would look like
          </div>
        </div>
        {" "}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px", justifyContent: "space-between" }}>
          <div className="card c-blush" style={{ padding: "12px 18px" }}>
            <div className="lbl" style={{ color: "var(--ink)" }}>In her own words</div>
            {" "}
            <div className="hand" style={{ fontSize: "22px", lineHeight: "1.15" }}>
              “Where do my current ideas sit?” · “How do I know an idea is new?”
              <br />
              “Might not be innovative enough.” · “What materials would I need?”
            </div>
          </div>
          {" "}
          <div className="card c-white" style={{ padding: "12px 18px" }}>
            <div className="lbl">So we gave creativity a structure</div>
            {" "}
            <div className="flowrow" style={{ marginTop: "6px", flexWrap: "wrap" }}>
              <span className="step c-aqua a-light" style={{ "--i": 0 }}>Define</span>
              <span className="arrow a-arrow" style={{ "--i": 0 }}>→</span>
              <span className="step c-aqua a-light" style={{ "--i": 1 }}>Play</span>
              <span className="arrow a-arrow" style={{ "--i": 1 }}>→</span>
              <span className="step c-aqua a-light" style={{ "--i": 2 }}>Ideate</span>
              <span className="arrow a-arrow" style={{ "--i": 2 }}>→</span>
              <span className="step c-sea a-light" style={{ "--i": 3 }}>Prototype</span>
              <span className="arrow a-arrow" style={{ "--i": 3 }}>→</span>
              <span className="step c-blush a-light" style={{ "--i": 4 }}>Evaluate</span>
              <span className="arrow a-arrow" style={{ "--i": 4 }}>→</span>
              <span className="step c-gold a-light" style={{ "--i": 5 }}>Plan</span>
            </div>
            {" "}
            <p className="hand" style={{ fontSize: "20px", color: "var(--coral)", marginTop: "6px" }}>borrowed from Shark Tank: pitch, get judged, improve</p>
          </div>
          {" "}
          <div className="card c-gold" style={{ padding: "12px 18px" }}>
            <div className="lbl" style={{ color: "var(--ink)" }}>What she walks away with: something to touch, not just an idea</div>
            {" "}
            <div className="grid" style={{ gridTemplateColumns: "repeat(4,1fr)", gap: "10px", marginTop: "4px" }}>
              <div className="card c-white mini" style={{ padding: "7px 10px", boxShadow: "3px 3px 0 var(--ink)", borderRadius: "12px" }}>
                <b>Business Model Canvas</b>
                <br />
                one page
              </div>
              {" "}
              <div className="card c-white mini" style={{ padding: "7px 10px", boxShadow: "3px 3px 0 var(--ink)", borderRadius: "12px" }}>
                <b>3D model</b>
                <br />
                STL + OpenSCAD to print
              </div>
              {" "}
              <div className="card c-white mini" style={{ padding: "7px 10px", boxShadow: "3px 3px 0 var(--ink)", borderRadius: "12px" }}>
                <b>Launch plan</b>
                <br />
                8 weeks, a gate per phase
              </div>
              {" "}
              <div className="card c-white mini" style={{ padding: "7px 10px", boxShadow: "3px 3px 0 var(--ink)", borderRadius: "12px" }}>
                <b>Shark verdicts</b>
                <br />
                D, V, F out of 30
              </div>
            </div>
          </div>
        </div>
      </div>
      {" "}
      <div className="foot">
        <span>
          <b>Synthetic Shark Tank</b>
          {" "}· MGMT6114 Creative Idea Generation with AI
        </span>
        <span>03 / 07</span>
      </div>
    </section>
  );
}
