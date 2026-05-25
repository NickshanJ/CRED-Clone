const brands = ["Zomato","Swiggy","Nykaa","Myntra","MakeMyTrip","BookMyShow","Urban Company","Lenskart","Tata Cliq","Ajio","Cult.fit","Mamaearth","PharmEasy","Boat","Bewakoof","Wow Skin"];

export default function MarqueeSection() {
  const all = [...brands, ...brands];
  return (
    <section style={{ background: "#0A0A0A", padding: "48px 0", overflow: "hidden", position: "relative" }}>
      <div className="divider-gold" style={{ marginBottom: 0 }} />
      <p style={{ textAlign: "center", color: "#888888", fontSize: 11, letterSpacing: "0.35em", textTransform: "uppercase", fontFamily: "'Space Mono', monospace", margin: "32px 0 20px" }}>
        Rewards from 1000+ premium brands
      </p>
      <div className="marquee-wrap" style={{ marginBottom: 10 }}>
        <div className="marquee-track">
          {all.map((b, i) => (
            <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 8, margin: "0 28px", color: "#888888", fontSize: 13, letterSpacing: "0.2em", fontFamily: "'Space Mono', monospace", whiteSpace: "nowrap" }}>
              <span style={{ color: "rgba(201,168,76,0.25)", fontSize: 10 }}>◆</span>
              {b.toUpperCase()}
            </span>
          ))}
        </div>
      </div>
      <div className="marquee-wrap">
        <div className="marquee-track-rev">
          {[...all].reverse().map((b, i) => (
            <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 8, margin: "0 28px", color: "#2A2A2A", fontSize: 13, letterSpacing: "0.2em", fontFamily: "'Space Mono', monospace", whiteSpace: "nowrap" }}>
              <span style={{ color: "rgba(201,168,76,0.08)", fontSize: 10 }}>◇</span>
              {b.toUpperCase()}
            </span>
          ))}
        </div>
      </div>
      <div className="divider-dark" style={{ marginTop: 32 }} />
    </section>
  );
}