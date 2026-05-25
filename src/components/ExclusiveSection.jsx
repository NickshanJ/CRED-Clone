import { motion } from "framer-motion";
import { useReveal } from "../hooks/useReveal";

export default function ExclusiveSection() {
  const ref = useReveal();

  return (
    <section style={{ background: "#000000", padding: "0 24px", position: "relative", overflow: "hidden" }}>
      <div className="divider-gold" />

      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "80px 0" }}>

        {/* Left-aligned headline */}
        <div ref={ref} className="reveal" style={{ marginBottom: 64 }}>
          <p
            style={{
              color: "#777777",
              fontSize: 11,
              letterSpacing: "0.35em",
              textTransform: "uppercase",
              marginBottom: 16,
            }}
          >
            — Why CRED —
          </p>

          <h2
            style={{
              fontSize: "clamp(2.8rem, 8vw, 7rem)",
              fontWeight: 900,
              lineHeight: 0.9,
              color: "#FFFFFF",
              textTransform: "uppercase",
              marginBottom: 4,
            }}
          >
            Not Everyone
          </h2>

          <h2
            style={{
              fontSize: "clamp(2.8rem, 8vw, 7rem)",
              fontWeight: 900,
              lineHeight: 0.9,
              color: "#FFFFFF",
              textTransform: "uppercase",
            }}
          >
            Gets In.
          </h2>

          <p
            style={{
              marginTop: 24,
              color: "#888888",
              fontSize: 17,
              maxWidth: 540,
              lineHeight: 1.7,
            }}
          >
            CRED is built exclusively for high credit-score individuals.
            If you qualify, you gain access to a world where paying bills
            earns you premium rewards.
          </p>
        </div>

        {/* Three column grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 1,
            background: "#222222",
          }}
        >
          {[
            {
              number: "01",
              title: "Check Eligibility",
              desc: "Sign up and verify your credit score. Only 750+ scores get access to CRED's exclusive club.",
            },
            {
              number: "02",
              title: "Pay & Earn",
              desc: "Pay your credit card bills through CRED and earn CRED coins on every rupee paid.",
            },
            {
              number: "03",
              title: "Unlock Rewards",
              desc: "Redeem coins for exclusive cashback, deals, travel perks, and hidden vault offers.",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              style={{
                background: "#000000",
                padding: 40,
                cursor: "default",
                transition: "background 0.3s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "#111111")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = "#000000")
              }
            >
              <span
                style={{
                  fontSize: 52,
                  fontWeight: 900,
                  color: "#1F1F1F",
                  display: "block",
                }}
              >
                {item.number}
              </span>

              <h3
                style={{
                  marginTop: 16,
                  color: "#FFFFFF",
                  fontSize: 20,
                  fontWeight: 700,
                }}
              >
                {item.title}
              </h3>

              <p
                style={{
                  marginTop: 10,
                  color: "#888888",
                  fontSize: 14,
                  lineHeight: 1.7,
                }}
              >
                {item.desc}
              </p>

              <div
                style={{
                  marginTop: 24,
                  width: 32,
                  height: 2,
                  background: "#FFFFFF",
                  transition: "width 0.5s",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.width = "64px")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.width = "32px")
                }
              />
            </motion.div>
          ))}
        </div>

        {/* Founder quote */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          style={{
            marginTop: 64,
            borderLeft: "2px solid #FFFFFF22",
            paddingLeft: 32,
          }}
        >
          <blockquote
            style={{
              fontSize: "clamp(1.1rem, 2.5vw, 1.8rem)",
              fontWeight: 300,
              color: "#888888",
              maxWidth: 700,
              lineHeight: 1.6,
            }}
          >
            "We built CRED to reward behavior that the financial system
            has long taken for granted —
            <span style={{ color: "#FFFFFF", fontWeight: 500 }}>
              {" "}paying your bills on time.
            </span>"
          </blockquote>

          <p
            style={{
              marginTop: 16,
              color: "#777777",
              fontSize: 13,
              letterSpacing: "0.1em",
            }}
          >
            — Kunal Shah, Founder & CEO
          </p>
        </motion.div>
      </div>

      <div className="divider-dark" />
    </section>
  );
}