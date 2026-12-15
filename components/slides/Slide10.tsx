import SnarksFin from './SnarksFin';

export default function Slide10() {
  return (
    <section className="slide" style={{ background: "linear-gradient(180deg,#fbf6ec 0 60%,#d8eff0 60% 100%)", padding: "60px 72px" }}>
      <svg style={{ position: "absolute", left: "0", top: "395px", width: "1280px", height: "60px" }} viewBox="0 0 1280 60" preserveAspectRatio="none">
        <path d="M0 40 Q 40 15 80 40 T 160 40 T 240 40 T 320 40 T 400 40 T 480 40 T 560 40 T 640 40 T 720 40 T 800 40 T 880 40 T 960 40 T 1040 40 T 1120 40 T 1200 40 T 1280 40 V60 H0Z" fill="#d8eff0" stroke="#1f3347" strokeWidth="3" />
      </svg>
      {" "}
      <h1 style={{ fontSize: "100px", marginTop: "70px", position: "relative", zIndex: "2" }}>
        Thank{" "}
        <em style={{ color: "inherit", fontStyle: "normal", fontWeight: "inherit" }}>you!</em>
      </h1>
      {" "}
      <p className="sub" style={{ fontSize: "26px", color: "var(--ink)", maxWidth: "560px", position: "relative", zIndex: "2" }}>The Sharks are ready for your questions.</p>
      {" "}
      <p className="hand" style={{ fontSize: "26px", marginTop: "14px", position: "relative", zIndex: "2", color: "var(--sea-d)" }}>
        <a className="deck-link" href="#11">want to swim deeper? the appendix is right after this →</a>
      </p>
      {" "}
      <div className="hand" style={{ position: "absolute", left: "1010px", top: "70px", fontSize: "32px", zIndex: "3", transform: "rotate(-6deg)", color: "var(--coral)" }}>ask us anything!</div>
      {" "}
      <div style={{ position: "absolute", right: "56px", top: "120px", width: "560px", height: "330px", zIndex: "2" }}>
        <img className="shark" src="/assets/parks.png" style={{ position: "absolute", left: "0", top: "80px", width: "190px", transform: "rotate(-6deg)" }} alt="Parks, the retail Shark" />
        {" "}
        <img className="shark" src="/assets/bucks.png" style={{ position: "absolute", left: "175px", top: "20px", width: "215px" }} alt="Bucks, the money Shark" />
        {" "}
        <img className="shark" src="/assets/sparks.png" style={{ position: "absolute", left: "370px", top: "85px", width: "190px", transform: "rotate(6deg)" }} alt="Sparks, the brand Shark" />
      </div>
      {" "}
      <SnarksFin style={{ position: "absolute", left: "880px", top: "540px", zIndex: "2" }} width="120" height="113" />
      {" "}
      <div className="hand" style={{ position: "absolute", left: "1010px", top: "590px", fontSize: "26px", zIndex: "2", transform: "rotate(-4deg)" }}>← even Snarks says thanks</div>
      {" "}
      <div style={{ position: "absolute", left: "72px", bottom: "62px", zIndex: "2" }}>
        <div className="lbl" style={{ color: "var(--ink)" }}>Synthetic Shark Tank</div>
        {" "}
        <div style={{ fontSize: "15px", fontWeight: "600", lineHeight: "1.5" }}>
          Ang Wee Khee · Janelle Tan Yan Ting · Keziah Sherlyn Vanessa Vickraman
          <br />
          Lim Zi Ming · Yeong Wan Wah (Jo)
        </div>
        {" "}
        <div style={{ fontSize: "15px", color: "var(--muted)", marginTop: "4px" }}>syntheticsharktank.vercel.app</div>
      </div>
    </section>
  );
}
