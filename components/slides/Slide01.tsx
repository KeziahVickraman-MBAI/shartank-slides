import SnarksFin from './SnarksFin';

export default function Slide01() {
  return (
    <section className="slide" style={{ background: "linear-gradient(180deg,#fbf6ec 0 60%,#d8eff0 60% 100%)", padding: "60px 72px" }}>
      <svg style={{ position: "absolute", left: "0", top: "395px", width: "1280px", height: "60px" }} viewBox="0 0 1280 60" preserveAspectRatio="none">
        <path d="M0 40 Q 40 15 80 40 T 160 40 T 240 40 T 320 40 T 400 40 T 480 40 T 560 40 T 640 40 T 720 40 T 800 40 T 880 40 T 960 40 T 1040 40 T 1120 40 T 1200 40 T 1280 40 V60 H0Z" fill="#d8eff0" stroke="#1f3347" strokeWidth="3" />
      </svg>
      {" "}
      <div className="tag" style={{ position: "relative", zIndex: "2" }}>
        <i>MGMT6114</i>
        Creative Idea Generation · Group project
      </div>
      {" "}
      <h1 style={{ fontSize: "76px", marginTop: "22px", maxWidth: "780px", position: "relative", zIndex: "2" }}>
        Synthetic
        <br />
        Shark Tank
      </h1>
      {" "}
      <p className="sub" style={{ fontSize: "24px", maxWidth: "640px", marginTop: "8px", color: "var(--ink)", position: "relative", zIndex: "2" }}>
        How we went from a whiteboard full of concepts to a platform that helps a seller{" "}
        <em style={{ fontFamily: "Fraunces", fontWeight: "600", color: "var(--sea-d)" }}>get past the obvious idea</em>
        .
      </p>
      {" "}
      <div style={{ position: "absolute", right: "56px", top: "150px", width: "560px", height: "330px", zIndex: "2" }}>
        <img className="shark" src="/assets/parks.png" style={{ position: "absolute", left: "0", top: "80px", width: "190px", transform: "rotate(-6deg)" }} alt="Parks, the retail Shark" />
        {" "}
        <img className="shark" src="/assets/bucks.png" style={{ position: "absolute", left: "175px", top: "20px", width: "215px" }} alt="Bucks, the money Shark" />
        {" "}
        <img className="shark" src="/assets/sparks.png" style={{ position: "absolute", left: "370px", top: "85px", width: "190px", transform: "rotate(6deg)" }} alt="Sparks, the brand Shark" />
      </div>
      {" "}
      <SnarksFin style={{ position: "absolute", left: "880px", top: "560px", zIndex: "2" }} width="120" height="113" />
      {" "}
      <div className="hand" style={{ position: "absolute", left: "990px", top: "585px", fontSize: "26px", zIndex: "2", transform: "rotate(-4deg)" }}>← Snarks is lurking</div>
      {" "}
      <div style={{ position: "absolute", left: "72px", bottom: "62px", zIndex: "2" }}>
        <div className="lbl" style={{ color: "var(--ink)" }}>Presented by</div>
        {" "}
        <div style={{ fontSize: "15px", fontWeight: "600", lineHeight: "1.5" }}>
          Ang Wee Khee · Janelle Tan Yan Ting · Keziah Sherlyn Vanessa Vickraman
          <br />
          Lim Zi Ming · Yeong Wan Wah (Jo) · December 2026
        </div>
        {" "}
        <div style={{ fontSize: "15px", color: "var(--muted)", marginTop: "4px" }}>syntheticsharktank.vercel.app</div>
      </div>
      {" "}
      <div className="foot" style={{ left: "72px", right: "72px" }}>
        <span>A guide to our creative ideation process</span>
        <span />
      </div>
    </section>
  );
}
