import SnarksFin from './SnarksFin';

export default function Slide09() {
  return (
    <section className="slide">
      <h1 style={{ fontSize: "40px", lineHeight: "1.08", marginTop: "4px", maxWidth: "860px" }}>
        Conclusion: Synthetic Shark Tank leads in{" "}
        <em>developing novel ideas!</em>
      </h1>
      {" "}
      <div style={{ position: "absolute", right: "60px", top: "26px", display: "flex", alignItems: "flex-end", gap: "2px" }}>
        <img src="/assets/parks.png" style={{ width: "92px" }} alt="Parks, the retail Shark" />
        <img src="/assets/bucks.png" style={{ width: "108px" }} alt="Bucks, the money Shark" />
        <img src="/assets/sparks.png" style={{ width: "92px" }} alt="Sparks, the brand Shark" />
      </div>
      {" "}
      <div className="grid" style={{ gridTemplateColumns: "1.9fr 1fr", gap: "18px", marginTop: "26px", height: "416px", alignItems: "stretch" }}>
        <div className="card c-white" style={{ padding: "10px 14px", display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
            <div className="lbl" style={{ margin: "0" }}>How the three approaches compare</div>
            <span style={{ fontSize: "12.5px", display: "flex", gap: "10px", alignItems: "center" }}>
              <span style={{ display: "inline-block", width: "12px", height: "12px", background: "#c9ebcd", border: "1.5px solid #888", borderRadius: "3px" }} />
              strong{" "}
              <span style={{ display: "inline-block", width: "12px", height: "12px", background: "#fff1d6", border: "1.5px solid #888", borderRadius: "3px" }} />
              some{" "}
              <span style={{ display: "inline-block", width: "12px", height: "12px", background: "#fbe1e1", border: "1.5px solid #888", borderRadius: "3px" }} />
              weak{" "}
              <span style={{ color: "var(--muted)" }}>· the team’s reading</span>
            </span>
          </div>
          {" "}
          <div style={{ display: "grid", gridTemplateColumns: "150px 1fr 1fr 1fr", gridTemplateRows: "auto repeat(4,1fr)", gap: "8px 8px", flex: "1" }}>
            <div />
            <div style={{ border: "2.5px solid var(--ink)", borderRadius: "10px", background: "#fff1d6", textAlign: "center", display: "flex", alignItems: "center", justifyContent: "center", lineHeight: "1.15", fontFamily: "Fraunces", fontWeight: "800", fontSize: "16px", padding: "3px 0" }}>Human only</div>
            <div style={{ border: "2.5px solid var(--ink)", borderRadius: "10px", background: "#e6e4f4", textAlign: "center", display: "flex", alignItems: "center", justifyContent: "center", lineHeight: "1.15", fontFamily: "Fraunces", fontWeight: "800", fontSize: "16px", padding: "3px 0" }}>Human + AI chat</div>
            <div style={{ border: "2.5px solid var(--ink)", borderRadius: "10px", background: "#9edbd5", textAlign: "center", display: "flex", alignItems: "center", justifyContent: "center", lineHeight: "1.15", fontFamily: "Fraunces", fontWeight: "800", fontSize: "16px", padding: "3px 0" }}>Synthetic Shark Tank</div>
            <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <b style={{ fontSize: "13px", letterSpacing: "1.2px", color: "#3f86c4" }}>NOVELTY · BY INDEX</b>
              <span style={{ fontSize: "11.5px", color: "var(--muted)" }}>0–100: distance from plain AI’s answer</span>
            </div>
            <div style={{ background: "#efede8", border: "1.5px solid #b9b3a6", borderRadius: "10px", padding: "6px 10px", fontSize: "13.5px", lineHeight: "1.3", display: "flex", alignItems: "center", gap: "8px" }}>Not scored: made outside the platform</div>
            <div style={{ background: "#fbe1e1", border: "1.5px solid #b9b3a6", borderRadius: "10px", padding: "6px 10px", fontSize: "13.5px", lineHeight: "1.3", display: "flex", alignItems: "center", gap: "8px" }}>
              <b style={{ fontFamily: "Fraunces", fontSize: "19px", whiteSpace: "nowrap" }}>3–16</b>
              {" "}plain AI answers, the benchmark
            </div>
            <div style={{ background: "#c9ebcd", border: "3px solid var(--ink)", borderRadius: "10px", padding: "6px 10px", fontSize: "13.5px", lineHeight: "1.3", display: "flex", alignItems: "center", gap: "8px" }}>
              <b style={{ fontFamily: "Fraunces", fontSize: "19px", whiteSpace: "nowrap" }}>35–63</b>
              {" "}our four selected ideas
            </div>
            <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <b style={{ fontSize: "13px", letterSpacing: "1.2px", color: "#3f86c4" }}>NOVELTY · BY US</b>
              <span style={{ fontSize: "11.5px", color: "var(--muted)" }}>the team’s own judgement</span>
            </div>
            <div style={{ background: "#fff1d6", border: "1.5px solid #b9b3a6", borderRadius: "10px", padding: "6px 10px", fontSize: "13.5px", lineHeight: "1.3", display: "flex", alignItems: "center", gap: "8px" }}>1 idea close to transformational, 4 ordinary</div>
            <div style={{ background: "#fbe1e1", border: "1.5px solid #b9b3a6", borderRadius: "10px", padding: "6px 10px", fontSize: "13.5px", lineHeight: "1.3", display: "flex", alignItems: "center", gap: "8px" }}>Conventional: close to the catalogue until pushed</div>
            <div style={{ background: "#c9ebcd", border: "3px solid var(--ink)", borderRadius: "10px", padding: "6px 10px", fontSize: "13.5px", lineHeight: "1.3", display: "flex", alignItems: "center", gap: "8px" }}>4 novel ideas: 2 implementable, 2 bolder but worth showing</div>
            <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <b style={{ fontSize: "13px", letterSpacing: "1.2px", color: "var(--ink)" }}>JUDGING</b>
            </div>
            <div style={{ background: "#fbe1e1", border: "1.5px solid #b9b3a6", borderRadius: "10px", padding: "6px 10px", fontSize: "13.5px", lineHeight: "1.3", display: "flex", alignItems: "center", gap: "8px" }}>None; self-doubt</div>
            <div style={{ background: "#fff1d6", border: "1.5px solid #b9b3a6", borderRadius: "10px", padding: "6px 10px", fontSize: "13.5px", lineHeight: "1.3", display: "flex", alignItems: "center", gap: "8px" }}>One voice, only when asked</div>
            <div style={{ background: "#c9ebcd", border: "3px solid var(--ink)", borderRadius: "10px", padding: "6px 10px", fontSize: "13.5px", lineHeight: "1.3", display: "flex", alignItems: "center", gap: "8px" }}>4 Sharks, blind, with a control idea</div>
            <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <b style={{ fontSize: "13px", letterSpacing: "1.2px", color: "var(--ink)" }}>MAIN LIMIT</b>
            </div>
            <div style={{ background: "#efede8", border: "1.5px solid #b9b3a6", borderRadius: "10px", padding: "6px 10px", fontSize: "13.5px", lineHeight: "1.3", display: "flex", alignItems: "center", gap: "8px" }}>Runs out of steam and holds back bolder ideas</div>
            <div style={{ background: "#efede8", border: "1.5px solid #b9b3a6", borderRadius: "10px", padding: "6px 10px", fontSize: "13.5px", lineHeight: "1.3", display: "flex", alignItems: "center", gap: "8px" }}>Sticks to the user’s first idea; needs skilled prompting</div>
            <div style={{ background: "#efede8", border: "3px solid var(--ink)", borderRadius: "10px", padding: "6px 10px", fontSize: "13.5px", lineHeight: "1.3", display: "flex", alignItems: "center", gap: "8px" }}>AI Sharks re-score ideas built on their own advice, so scores can creep up</div>
          </div>
          {" "}
          <p className="hand" style={{ fontSize: "18px", marginTop: "4px", color: "var(--muted)" }}>
            <a className="deck-link" href="#14">ideas produced, variety and developing: in the appendix (A4)</a>
          </p>
        </div>
        {" "}
        <div className="card c-white" style={{ padding: "10px 14px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div className="lbl">Our key takeaways on human–AI ideation</div>
          {" "}
          <div className="card c-aqua" style={{ padding: "10px 14px", boxShadow: "3px 4px 0 var(--ink)", marginBottom: "6px" }}>
            <b style={{ fontFamily: "Fraunces", fontSize: "16.5px", lineHeight: "1.15" }}>Humans design the search. AI does the searching.</b>
            <div style={{ fontSize: "12.5px", lineHeight: "1.3", marginTop: "3px" }}>A “what if” first, the obvious answer kept as a yardstick, and one judge whose job is to be unimpressed.</div>
          </div>
          {" "}
          <div style={{ display: "flex", gap: "12px", padding: "7px 0", borderTop: "2px dashed #d8d0bf" }}>
            <span className="num" style={{ width: "34px", height: "34px", fontSize: "16px", background: "var(--ink)", color: "#fff" }}>1</span>
            <div>
              <b style={{ fontFamily: "Fraunces", fontSize: "16.5px", lineHeight: "1.15" }}>AI gives many ideas, not sure answers</b>
              <div style={{ fontSize: "13px", lineHeight: "1.3", marginTop: "2px" }}>Great for variety and critique. Treat every score as a guess to test.</div>
            </div>
          </div>
          {" "}
          <div style={{ display: "flex", gap: "12px", padding: "7px 0", borderTop: "2px dashed #d8d0bf" }}>
            <span className="num" style={{ width: "34px", height: "34px", fontSize: "16px", background: "var(--ink)", color: "#fff" }}>2</span>
            <div>
              <b style={{ fontFamily: "Fraunces", fontSize: "16.5px", lineHeight: "1.15" }}>Looking finished is not the same as tested</b>
              <div style={{ fontSize: "13px", lineHeight: "1.3", marginTop: "2px" }}>A neat 3D model proves nothing. Print it and show real customers.</div>
            </div>
          </div>
          {" "}
          <div style={{ display: "flex", gap: "12px", padding: "7px 0", borderTop: "2px dashed #d8d0bf" }}>
            <span className="num" style={{ width: "34px", height: "34px", fontSize: "16px", background: "var(--ink)", color: "#fff" }}>3</span>
            <div>
              <b style={{ fontFamily: "Fraunces", fontSize: "16.5px", lineHeight: "1.15" }}>AI helps the owner. The owner still decides.</b>
              <div style={{ fontSize: "13px", lineHeight: "1.3", marginTop: "2px" }}>And someone outside should check that decision.</div>
            </div>
          </div>
        </div>
      </div>
      {" "}
      <div style={{ position: "absolute", left: "64px", right: "64px", bottom: "18px", background: "var(--ink)", borderRadius: "20px", padding: "9px 22px", display: "flex", alignItems: "center", gap: "18px", color: "#fff" }}>
        <div style={{ background: "#fff", borderRadius: "50%", padding: "4px" }}>
          <SnarksFin width="54" style={{ display: "block", flex: "none" }} />
        </div>
        {" "}
        <div style={{ flex: "1" }}>
          <div style={{ fontFamily: "Fraunces", fontWeight: "800", fontSize: "22px", lineHeight: "1.15", color: "#fff" }}>
            Ask the “what if” first.{" "}
            <span style={{ color: "#f7b8b8" }}>Protect originality on purpose.</span>
          </div>
          <div style={{ fontSize: "13.5px", color: "#c9d6e0", marginTop: "3px" }}>A purpose-built platform gave the best balance of new and doable ideas, because judges drift back to the obvious.</div>
        </div>
        {" "}
        <div style={{ borderLeft: "2px dashed #8aa", paddingLeft: "18px", fontSize: "14.5px", lineHeight: "1.35", width: "300px" }}>
          <b style={{ fontSize: "12px", letterSpacing: "1.5px", color: "#9edbd5" }}>NEXT</b>
          <br />
          Two what-ifs per run, and real customers judging the reworked ideas.
        </div>
      </div>
    </section>
  );
}
