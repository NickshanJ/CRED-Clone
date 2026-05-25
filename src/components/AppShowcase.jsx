import { motion } from "framer-motion";

const products = [
  {
    id: "01",
    name: "CRED Pay",
    headline: "Pay.\nEarn.\nRepeat.",
    desc: "One-tap bill payments. Earn coins on every payment.",
    bg: "#111111",
    tags: ["Credit Cards", "UPI", "Autopay"],
  },

  {
    id: "02",
    name: "CRED Store",
    headline: "Shop\nDifferently.",
    desc: "Premium products at member prices.",
    bg: "#111111",
    tags: ["Electronics", "Fashion", "Lifestyle"],
  },

  {
    id: "03",
    name: "CRED Travel",
    headline: "Fly\nPremium.",
    desc: "Exclusive member fares on flights and hotels.",
    bg: "#111111",
    tags: ["Flights", "Hotels", "Experiences"],
  },

  {
    id: "04",
    name: "CRED Mint",
    headline: "Save.\nEarn More.",
    desc: "High-yield savings and smart investment options.",
    bg: "#111111",
    tags: ["Savings", "FDs", "Gold"],
  },
];

export default function AppShowcase() {
  return (
    <section
      style={{
        background: "#000000",
        padding: "0 24px",
      }}
    >

      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: "64px 0",
        }}
      >

        {/* Heading */}
        <div style={{ marginBottom: 48 }}>

          <p
            style={{
              color: "#777777",
              fontSize: 11,
              letterSpacing: "0.35em",
              textTransform: "uppercase",
              marginBottom: 12,
            }}
          >
            — The CRED Universe —
          </p>

          <h2
            style={{
              fontSize: "clamp(2.5rem, 7vw, 6rem)",
              fontWeight: 900,
              lineHeight: 0.9,
              color: "#FFFFFF",
              textTransform: "uppercase",
            }}
          >
            One App.{" "}

            <span style={{ color: "#FFFFFF" }}>
              Infinite Rewards.
            </span>
          </h2>

        </div>

        {/* Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 16,
          }}
        >

          {products.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: i * 0.1,
              }}
              whileHover={{ y: -6 }}
              style={{
                background: p.bg,
                padding: 32,
                cursor: "pointer",
                transition: "0.2s",
                border: "1px solid #2A2A2A",
                boxShadow:
                  "4px 4px 0px rgba(255,255,255,0.08)",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.boxShadow =
                  "6px 6px 0px rgba(255,255,255,0.18)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.boxShadow =
                  "4px 4px 0px rgba(255,255,255,0.08)")
              }
            >

              {/* Number */}
              <span
                style={{
                  fontSize: 44,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  opacity: 0.08,
                  display: "block",
                }}
              >
                {p.id}
              </span>

              {/* Name */}
              <p
                style={{
                  fontSize: 11,
                  letterSpacing: "0.25em",
                  textTransform: "uppercase",
                  color: "#FFFFFF",
                  marginTop: 12,
                }}
              >
                {p.name}
              </p>

              {/* Headline */}
              <h3
                style={{
                  fontSize: 28,
                  fontWeight: 900,
                  lineHeight: 1.1,
                  textTransform: "uppercase",
                  color: "#FFFFFF",
                  marginTop: 6,
                  whiteSpace: "pre-line",
                }}
              >
                {p.headline}
              </h3>

              {/* Description */}
              <p
                style={{
                  color: "#888888",
                  fontSize: 13,
                  lineHeight: 1.6,
                  marginTop: 10,
                }}
              >
                {p.desc}
              </p>

              {/* Tags */}
              <div
                style={{
                  marginTop: 20,
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 6,
                }}
              >
                {p.tags.map((t) => (
                  <span
                    key={t}
                    style={{
                      fontSize: 11,
                      padding: "4px 10px",
                      border:
                        "1px solid rgba(255,255,255,0.2)",
                      color: "#FFFFFF",
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* CTA */}
              <p
                style={{
                  marginTop: 16,
                  fontSize: 12,
                  color: "#FFFFFF",
                  letterSpacing: "0.12em",
                }}
              >
                EXPLORE →
              </p>

            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}