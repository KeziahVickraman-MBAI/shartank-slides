import ReplayButton from "./ReplayButton";

/** 02 · Inside each diamond: cards drop into each funnel, then the gold output pops in. */
export default function Slide04() {
  return (
    <section className="slide">
      <div className="tag">
        <i>02</i>
        How we got here{" "}
        <span className="ct">· inside each diamond</span>
      </div>
      {" "}
      <h1>
        What went in, and what{" "}
        <em>came out</em>
      </h1>
      {" "}
      <div className="grid" style={{ gridTemplateColumns: "1fr 1fr 1fr", gap: "20px", marginTop: "50px", alignItems: "start" }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div className="lbl" style={{ marginBottom: "6px" }}>1 · What we threw in: class concepts</div>
          {" "}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", justifyContent: "center", height: "118px", alignContent: "center", padding: "0 6px" }}>
            <span className="chip a-drop" style={{ "--i": 0, "--col": 0, background: "#fff", fontSize: "13.5px", transform: "rotate(-4deg)" }}>Regression to the mean</span>
            <span className="chip a-drop" style={{ "--i": 1, "--col": 0, background: "#fff", fontSize: "13.5px", transform: "rotate(3deg)" }}>Play</span>
            <span className="chip a-drop" style={{ "--i": 2, "--col": 0, background: "#fff", fontSize: "13.5px", transform: "rotate(-2deg)" }}>Design thinking</span>
            <span className="chip a-drop" style={{ "--i": 3, "--col": 0, background: "#fff", fontSize: "13.5px", transform: "rotate(4deg)" }}>Double Diamond</span>
            <span className="chip a-drop" style={{ "--i": 4, "--col": 0, background: "#fff", fontSize: "13.5px", transform: "rotate(-3deg)" }}>Human vs AI intelligence</span>
            <span className="chip a-drop" style={{ "--i": 5, "--col": 0, background: "#fff", fontSize: "13.5px", transform: "rotate(2deg)" }}>Business models</span>
          </div>
          {" "}
          <svg viewBox="0 0 330 130" style={{ width: "330px", display: "block", marginTop: "6px" }}>
            <path d="M8 6 H322 L196 96 V124 H134 V96 Z" fill="#9edbd5" stroke="#1f3347" strokeWidth="3" strokeLinejoin="round" />
            <text x="165" y="44" textAnchor="middle" fontFamily="Caveat" fontWeight="700" fontSize="22" fill="#1f3347">a human + AI session</text>
            <path d="M165 60 V84" stroke="#1f3347" strokeWidth="2.5" />
            <path d="M158 78 L165 86 L172 78" fill="none" stroke="#1f3347" strokeWidth="2.5" />
          </svg>
          {" "}
          <div className="card c-gold a-pop" style={{ "--col": 0, padding: "10px 14px", marginTop: "8px", textAlign: "center", width: "300px", height: "76px", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "3px 4px 0 var(--ink)" }}>
            <b style={{ fontFamily: "Fraunces", fontSize: "18px", lineHeight: "1.2" }}>Synthetic Shark Tank</b>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div className="lbl" style={{ marginBottom: "6px" }}>2 · Frameworks to judge with</div>
          {" "}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", justifyContent: "center", height: "118px", alignContent: "center", padding: "0 6px" }}>
            <span className="chip a-drop" style={{ "--i": 0, "--col": 1, background: "#fff", fontSize: "13.5px", transform: "rotate(-4deg)" }}>Play (March)</span>
            <span className="chip a-drop" style={{ "--i": 1, "--col": 1, background: "#fff", fontSize: "13.5px", transform: "rotate(3deg)" }}>DVF</span>
            <span className="chip a-drop" style={{ "--i": 2, "--col": 1, background: "#fff", fontSize: "13.5px", transform: "rotate(-2deg)" }}>Boden</span>
            <span className="chip a-drop" style={{ "--i": 3, "--col": 1, background: "#fff", fontSize: "13.5px", transform: "rotate(4deg)" }}>Norman</span>
            <span className="chip a-drop" style={{ "--i": 4, "--col": 1, background: "#fff", fontSize: "13.5px", transform: "rotate(-3deg)" }}>TRIZ</span>
            <span className="chip a-drop" style={{ "--i": 5, "--col": 1, background: "#fff", fontSize: "13.5px", transform: "rotate(2deg)" }}>Ten Types</span>
            <span className="chip a-drop" style={{ "--i": 6, "--col": 1, background: "#fff", fontSize: "13.5px", transform: "rotate(-3deg)" }}>SCAMPER</span>
          </div>
          {" "}
          <svg viewBox="0 0 330 130" style={{ width: "330px", display: "block", marginTop: "6px" }}>
            <path d="M8 6 H322 L196 96 V124 H134 V96 Z" fill="#a9d2f0" stroke="#1f3347" strokeWidth="3" strokeLinejoin="round" />
            <text x="165" y="44" textAnchor="middle" fontFamily="Caveat" fontWeight="700" fontSize="22" fill="#1f3347">a tank needs judges</text>
            <path d="M165 60 V84" stroke="#1f3347" strokeWidth="2.5" />
            <path d="M158 78 L165 86 L172 78" fill="none" stroke="#1f3347" strokeWidth="2.5" />
          </svg>
          {" "}
          <div className="card c-gold a-pop" style={{ "--col": 1, padding: "10px 14px", marginTop: "8px", textAlign: "center", width: "300px", height: "76px", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "3px 4px 0 var(--ink)" }}>
            <b style={{ fontFamily: "Fraunces", fontSize: "18px", lineHeight: "1.2" }}>
              What-if cards to play,
              <br />
              DVF Sharks to judge
            </b>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div className="lbl" style={{ marginBottom: "6px" }}>3 · Our teammate’s problems</div>
          {" "}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", justifyContent: "center", height: "118px", alignContent: "center", padding: "0 6px" }}>
            <span className="chip a-drop" style={{ "--i": 0, "--col": 2, background: "#fff", fontSize: "13.5px", transform: "rotate(-4deg)" }}>No R&D team</span>
            <span className="chip a-drop" style={{ "--i": 1, "--col": 2, background: "#fff", fontSize: "13.5px", transform: "rotate(3deg)" }}>Ideas feel ordinary</span>
            <span className="chip a-drop" style={{ "--i": 2, "--col": 2, background: "#fff", fontSize: "13.5px", transform: "rotate(-2deg)" }}>Expand or innovate?</span>
            <span className="chip a-drop" style={{ "--i": 3, "--col": 2, background: "#fff", fontSize: "13.5px", transform: "rotate(4deg)" }}>Which materials?</span>
            <span className="chip a-drop" style={{ "--i": 4, "--col": 2, background: "#fff", fontSize: "13.5px", transform: "rotate(-3deg)" }}>Is it new?</span>
            <span className="chip a-drop" style={{ "--i": 5, "--col": 2, background: "#fff", fontSize: "13.5px", transform: "rotate(2deg)" }}>Where do ideas sit?</span>
          </div>
          {" "}
          <svg viewBox="0 0 330 130" style={{ width: "330px", display: "block", marginTop: "6px" }}>
            <path d="M8 6 H322 L196 96 V124 H134 V96 Z" fill="#c9c3f3" stroke="#1f3347" strokeWidth="3" strokeLinejoin="round" />
            <text x="165" y="44" textAnchor="middle" fontFamily="Caveat" fontWeight="700" fontSize="22" fill="#1f3347">one seller, one need</text>
            <path d="M165 60 V84" stroke="#1f3347" strokeWidth="2.5" />
            <path d="M158 78 L165 86 L172 78" fill="none" stroke="#1f3347" strokeWidth="2.5" />
          </svg>
          {" "}
          <div className="card c-gold a-pop" style={{ "--col": 2, padding: "10px 14px", marginTop: "8px", textAlign: "center", width: "300px", height: "76px", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "3px 4px 0 var(--ink)" }}>
            <b style={{ fontFamily: "Fraunces", fontSize: "18px", lineHeight: "1.2" }}>
              A new product:
              <br />
              innovation, not expansion
            </b>
          </div>
        </div>
      </div>
      {" "}
      <ReplayButton />
      <div className="foot">
        <span>
          <b>Synthetic Shark Tank</b>
          {" "}· MGMT6114 Creative Idea Generation with AI
        </span>
        <span>02 / 07</span>
      </div>
    </section>
  );
}
