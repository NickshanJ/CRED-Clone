import { motion } from "framer-motion";

const reviews = [
  {
    name: "Priya S.",
    city: "Bangalore",
    coins: "8,240",
    score: 812,
    text: "CRED made me actually excited to pay my bills. The rewards are genuinely useful — not just points collecting dust.",
  },
  {
    name: "Rahul M.",
    city: "Hyderabad",
    coins: "15,620",
    score: 831,
    text: "Credit score tracking alone is worth it. Clear, honest, actually actionable — not vague suggestions.",
  },
  {
    name: "Sneha I.",
    city: "Chennai",
    coins: "11,800",
    score: 798,
    text: "As a CA I'm skeptical of fintech promises. CRED delivers. Transparent, no hidden charges, real rewards.",
  },
  {
    name: "Arjun N.",
    city: "Mumbai",
    coins: "22,410",
    score: 844,
    text: "CRED Travel saved me ₹12,000 on my last business trip. Member perks are genuinely premium.",
  },
  {
    name: "Kavya R.",
    city: "Pune",
    coins: "6,990",
    score: 807,
    text: "The UX is flawless. Every interaction feels intentional. This is what fintech should look like.",
  },
  {
    name: "Vikram S.",
    city: "Delhi",
    coins: "31,200",
    score: 856,
    text: "Finally a fintech that respects your intelligence. No spam, no dark patterns — just value.",
  },
];

export default function TestimonialsSection() {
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
            — Member Stories —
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
            The CRED{" "}
            <span style={{ color: "#FFFFFF" }}>
              Difference.
            </span>
          </h2>

        </div>

        {/* Store Ratings */}
        <div
          style={{
            display: "flex",
            gap: 12,
            flexWrap: "wrap",
            marginBottom: 40,
          }}
        >

          {[
            {
              store: "App Store",
              rating: "4.9",
              count: "2M+",
              emoji: "🍎",
            },
            {
              store: "Google Play",
              rating: "4.7",
              count: "5M+",
              emoji: "🤖",
            },
          ].map((s, i) => (
            <div
              key={i}
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid #2A2A2A",
                padding: "16px 24px",
                display: "flex",
                alignItems: "center",
                gap: 14,
              }}
            >

              <span style={{ fontSize: 24 }}>
                {s.emoji}
              </span>

              <div>
                <p
                  style={{
                    color: "#888888",
                    fontSize: 11,
                  }}
                >
                  {s.store}
                </p>

                <p
                  style={{
                    color: "#FFFFFF",
                    fontWeight: 900,
                    fontSize: 22,
                  }}
                >
                  {s.rating} ★
                </p>

                <p
                  style={{
                    color: "#888888",
                    fontSize: 11,
                  }}
                >
                  {s.count} reviews
                </p>
              </div>

            </div>
          ))}
        </div>

        {/* Reviews Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 12,
          }}
        >

          {reviews.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: i * 0.07,
              }}
              whileHover={{ y: -4 }}
              style={{
                background: "#111111",
                border: "1px solid #2A2A2A",
                padding: 24,
                cursor: "default",
                transition: "border-color 0.3s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.borderColor =
                  "rgba(255,255,255,0.25)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.borderColor =
                  "#2A2A2A")
              }
            >

              {/* Stars */}
              <div
                style={{
                  display: "flex",
                  gap: 2,
                  marginBottom: 12,
                }}
              >
                {"★★★★★"
                  .split("")
                  .map((s, j) => (
                    <span
                      key={j}
                      style={{
                        color: "#FFFFFF",
                        fontSize: 12,
                      }}
                    >
                      {s}
                    </span>
                  ))}
              </div>

              {/* Review Text */}
              <p
                style={{
                  color: "#FFFFFF",
                  fontSize: 14,
                  lineHeight: 1.7,
                  marginBottom: 16,
                }}
              >
                "{r.text}"
              </p>

              {/* Bottom */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  borderTop: "1px solid #2A2A2A",
                  paddingTop: 12,
                }}
              >

                {/* Left */}
                <div>
                  <p
                    style={{
                      color: "#FFFFFF",
                      fontSize: 14,
                      fontWeight: 600,
                    }}
                  >
                    {r.name}
                  </p>

                  <p
                    style={{
                      color: "#888888",
                      fontSize: 12,
                    }}
                  >
                    {r.city}
                  </p>
                </div>

                {/* Right */}
                <div style={{ textAlign: "right" }}>

                  <p
                    style={{
                      color: "#FFFFFF",
                      fontSize: 12,
                    }}
                  >
                    {r.coins} coins
                  </p>

                  <p
                    style={{
                      color: "#FFFFFF",
                      fontSize: 12,
                    }}
                  >
                    Score: {r.score}
                  </p>

                </div>

              </div>

            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}