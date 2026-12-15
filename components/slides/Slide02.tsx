export default function Slide02() {
  return (
    <section className="slide">
      <div className="tag">
        <i>00</i>
        Contents
      </div>
      {" "}
      <h1>
        Today's dive{" "}
        <em>plan</em>
      </h1>
      {" "}
      <div className="grid" style={{ gridTemplateColumns: "1fr 1fr", gap: "26px 50px", marginTop: "30px", maxWidth: "900px" }}>
        <a href="#3" className="toc-link" style={{ display: "flex", gap: "16px", alignItems: "center" }}>
          <span className="num c-aqua" style={{ width: "44px", height: "44px", fontSize: "18px" }}>01</span>
          <div>
            <b style={{ fontSize: "24px", fontFamily: "Fraunces" }}>How we got here</b>
            <div style={{ color: "var(--muted)", fontSize: "17px" }}>Diverge, converge, three times over</div>
          </div>
        </a>
        <a href="#4" className="toc-link" style={{ display: "flex", gap: "16px", alignItems: "center" }}>
          <span className="num c-aqua" style={{ width: "44px", height: "44px", fontSize: "18px" }}>02</span>
          <div>
            <b style={{ fontSize: "24px", fontFamily: "Fraunces" }}>Inside each diamond</b>
            <div style={{ color: "var(--muted)", fontSize: "17px" }}>What went in, and what came out</div>
          </div>
        </a>
        <a href="#5" className="toc-link" style={{ display: "flex", gap: "16px", alignItems: "center" }}>
          <span className="num c-sea" style={{ width: "44px", height: "44px", fontSize: "18px" }}>03</span>
          <div>
            <b style={{ fontSize: "24px", fontFamily: "Fraunces" }}>Meet our seller</b>
            <div style={{ color: "var(--muted)", fontSize: "17px" }}>Her pain points, and the structure we gave her</div>
          </div>
        </a>
        <a href="#6" className="toc-link" style={{ display: "flex", gap: "16px", alignItems: "center" }}>
          <span className="num c-lav" style={{ width: "44px", height: "44px", fontSize: "18px" }}>04</span>
          <div>
            <b style={{ fontSize: "24px", fontFamily: "Fraunces" }}>The process</b>
            <div style={{ color: "var(--muted)", fontSize: "17px" }}>Ideate, prototype, evaluate: the big picture</div>
          </div>
        </a>
        <a href="#7" className="toc-link" style={{ display: "flex", gap: "16px", alignItems: "center" }}>
          <span className="num c-blush" style={{ width: "44px", height: "44px", fontSize: "18px" }}>05</span>
          <div>
            <b style={{ fontSize: "24px", fontFamily: "Fraunces" }}>Under the hood</b>
            <div style={{ color: "var(--muted)", fontSize: "17px" }}>What makes it better than a chatbot</div>
          </div>
        </a>
        <a href="#8" className="toc-link" style={{ display: "flex", gap: "16px", alignItems: "center" }}>
          <span className="num c-gold" style={{ width: "44px", height: "44px", fontSize: "18px" }}>06</span>
          <div>
            <b style={{ fontSize: "24px", fontFamily: "Fraunces" }}>Demo</b>
            <div style={{ color: "var(--muted)", fontSize: "17px" }}>Dive time: the platform, end to end</div>
          </div>
        </a>
        <a href="#9" className="toc-link" style={{ display: "flex", gap: "16px", alignItems: "center" }}>
          <span className="num c-mint" style={{ width: "44px", height: "44px", fontSize: "18px" }}>07</span>
          <div>
            <b style={{ fontSize: "24px", fontFamily: "Fraunces" }}>Conclusion</b>
            <div style={{ color: "var(--muted)", fontSize: "17px" }}>Three approaches, compared</div>
          </div>
        </a>
        <a href="#11" className="toc-link" style={{ display: "flex", gap: "16px", alignItems: "center" }}>
          <span className="num c-white" style={{ width: "44px", height: "44px", fontSize: "18px" }}>A</span>
          <div>
            <b style={{ fontSize: "24px", fontFamily: "Fraunces" }}>Appendix</b>
            <div style={{ color: "var(--muted)", fontSize: "17px" }}>The concepts behind it, for your questions</div>
          </div>
        </a>
      </div>
      {" "}
      <img className="shark" src="/assets/parks.png" style={{ position: "absolute", right: "70px", bottom: "80px", width: "210px", zIndex: "1" }} alt="Parks, the retail Shark" />
      {" "}
      <div className="hand" style={{ position: "absolute", right: "90px", bottom: "300px", fontSize: "28px", transform: "rotate(-5deg)" }}>let's swim through it!</div>
      {" "}
      <svg className="wave" viewBox="0 0 1280 60" preserveAspectRatio="none">
        <path d="M0 30 Q 40 10 80 30 T 160 30 T 240 30 T 320 30 T 400 30 T 480 30 T 560 30 T 640 30 T 720 30 T 800 30 T 880 30 T 960 30 T 1040 30 T 1120 30 T 1200 30 T 1280 30 V60 H0Z" fill="#d8eff0" />
      </svg>
      {" "}
      <div className="foot">
        <span>
          <b>Synthetic Shark Tank</b>
          {" "}· MGMT6114 Creative Idea Generation with AI
        </span>
        <span />
      </div>
    </section>
  );
}
