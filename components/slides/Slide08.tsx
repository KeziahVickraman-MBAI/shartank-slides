import SnarksFin from './SnarksFin';

export default function Slide08() {
  return (
    <section className="slide" style={{ background: "linear-gradient(180deg,#fbf6ec 0 58%,#d8eff0 58% 100%)", padding: "60px 72px" }}>
      <svg style={{ position: "absolute", left: "0", top: "380px", width: "1280px", height: "60px" }} viewBox="0 0 1280 60" preserveAspectRatio="none">
        <path d="M0 40 Q 40 15 80 40 T 160 40 T 240 40 T 320 40 T 400 40 T 480 40 T 560 40 T 640 40 T 720 40 T 800 40 T 880 40 T 960 40 T 1040 40 T 1120 40 T 1200 40 T 1280 40 V60 H0Z" fill="#d8eff0" stroke="#1f3347" strokeWidth="3" />
      </svg>
      {" "}
      <div className="tag" style={{ position: "relative", zIndex: "2" }}>
        <i>06</i>
        Demo
      </div>
      {" "}
      <h1 style={{ fontSize: "96px", marginTop: "40px", position: "relative", zIndex: "2" }}>
        Dive time
        <em style={{ color: "inherit", fontStyle: "normal", fontWeight: "inherit" }}>!</em>
      </h1>
      {" "}
      <p className="sub" style={{ fontSize: "26px", color: "var(--ink)", maxWidth: "620px", position: "relative", zIndex: "2" }}>Let’s step into the tank and see what it looks like, end to end.</p>
      {" "}
      <div style={{ position: "absolute", right: "70px", top: "110px", width: "520px", height: "300px", zIndex: "2" }}>
        <img className="shark" src="/assets/parks.png" style={{ position: "absolute", left: "0", top: "80px", width: "175px", transform: "rotate(-6deg)" }} alt="Parks, the retail Shark" />
        {" "}
        <img className="shark" src="/assets/bucks.png" style={{ position: "absolute", left: "165px", top: "20px", width: "200px" }} alt="Bucks, the money Shark" />
        {" "}
        <img className="shark" src="/assets/sparks.png" style={{ position: "absolute", left: "345px", top: "85px", width: "175px", transform: "rotate(6deg)" }} alt="Sparks, the brand Shark" />
      </div>
      {" "}
      <div style={{ position: "absolute", left: "72px", top: "470px", zIndex: "2", display: "flex", gap: "14px", flexWrap: "wrap", maxWidth: "780px" }}>
        <span className="step c-aqua">Brief</span>
        <span className="step c-aqua">Play</span>
        <span className="step c-aqua">Ideas</span>
        <span className="step c-sea">Prototype</span>
        <span className="step c-blush">Sharks</span>
        <span className="step c-gold">Plan</span>
      </div>
      {" "}
      <div style={{ position: "absolute", left: "72px", top: "540px", zIndex: "2", fontFamily: "Fraunces", fontWeight: "800", fontSize: "26px" }}>
        <a className="deck-link" href="https://syntheticsharktank.vercel.app" target="_blank" rel="noopener noreferrer" aria-label="syntheticsharktank.vercel.app (opens the live platform in a new tab)">syntheticsharktank.vercel.app</a>
      </div>
      {" "}
      <div style={{ position: "absolute", left: "900px", top: "520px", zIndex: "2" }}>
        <SnarksFin width="110" style={{ display: "block" }} />
      </div>
      {" "}
      <div className="hand" style={{ position: "absolute", left: "1010px", top: "560px", fontSize: "26px", zIndex: "2", transform: "rotate(-4deg)" }}>← Snarks is waiting</div>
      {" "}
      <div className="foot">
        <span>
          <b>Synthetic Shark Tank</b>
          {" "}· MGMT6114 Creative Idea Generation with AI
        </span>
        <span>06 / 07</span>
      </div>
    </section>
  );
}
