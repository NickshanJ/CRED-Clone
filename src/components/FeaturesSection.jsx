import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiCreditCard,
  FiGift,
  FiTrendingUp,
  FiSend,
  FiDollarSign,
  FiPercent,
} from "react-icons/fi";

const features = [
  {
    icon: FiCreditCard,
    tag: "CORE",
    title: "Credit Card Bills",
    headline: "Pay Bills,\nEarn Coins.",
    desc: "Pay all your credit card bills from one place. Every payment earns you CRED coins. Set reminders, track due dates, never miss a payment.",
    stats: [
      { label: "Cards Supported", value: "50+" },
      { label: "Avg Pay Time", value: "< 2 min" },
    ],
  },
  {
    icon: FiGift,
    tag: "EXCLUSIVE",
    title: "Rewards & Coins",
    headline: "Earn on\nEverything.",
    desc: "Redeem coins for exclusive deals, cashback, and premium rewards.",
    stats: [
      { label: "Brand Deals", value: "1000+" },
      { label: "Avg Saving", value: "₹2,400/mo" },
    ],
  },
  {
    icon: FiTrendingUp,
    tag: "FREE",
    title: "Credit Score",
    headline: "Know Your\nScore.",
    desc: "Monitor your credit score with real-time updates and insights.",
    stats: [
      { label: "Avg Member Score", value: "790" },
      { label: "Updates", value: "Real-time" },
    ],
  },
  {
    icon: FiSend,
    tag: "FAST",
    title: "UPI Payments",
    headline: "Pay Anyone,\nEarn Rewards.",
    desc: "Send money instantly and earn rewards on every transaction.",
    stats: [
      { label: "Banks", value: "500+" },
      { label: "Speed", value: "Instant" },
    ],
  },
  {
    icon: FiDollarSign,
    tag: "INSTANT",
    title: "CRED Cash",
    headline: "Credit Line,\nInstantly.",
    desc: "Get instant access to pre-approved credit with flexible repayment.",
    stats: [
      { label: "Max Credit", value: "₹5 Lakh" },
      { label: "Approval", value: "Instant" },
    ],
  },
  {
    icon: FiPercent,
    tag: "SAVINGS",
    title: "Cashback Offers",
    headline: "Save More,\nEvery Day.",
    desc: "Unlock cashback, member-only deals, and premium savings.",
    stats: [
      { label: "Avg Cashback", value: "8–15%" },
      { label: "Flash Deals/wk", value: "200+" },
    ],
  },
];

export default function FeaturesSection() {
  const [active, setActive] = useState(0);
  const f = features[active];

  return (
    <section
      id="features"
      style={{
        background: "#111111",
        padding: "0 24px",
        position: "relative",
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "64px 0" }}>

        {/* Header */}
        <div style={{ marginBottom: 40 }}>
          <p
            style={{
              color: "#777777",
              fontSize: 11,
              letterSpacing: "0.35em",
              textTransform: "uppercase",
              marginBottom: 12,
            }}
          >
            — What You Get —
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
            Everything You Deserve.
          </h2>
        </div>

        {/* Tabs */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 8,
            marginBottom: 40,
            borderBottom: "1px solid #2A2A2A",
            paddingBottom: 16,
          }}
        >
          {features.map((ft, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "8px 16px",
                fontSize: 14,
                fontWeight: 500,
                cursor: "pointer",
                border:
                  active === i
                    ? "1px solid #FFFFFF22"
                    : "1px solid #2A2A2A",
                color:
                  active === i
                    ? "#FFFFFF"
                    : "#888888",
                background:
                  active === i
                    ? "rgba(255,255,255,0.05)"
                    : "transparent",
                transition: "all 0.2s",
              }}
            >
              <ft.icon />
              <span>{ft.title.split(" ")[0]}</span>
            </button>
          ))}
        </div>

        {/* Detail */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 48,
              alignItems: "start",
            }}
          >

            {/* Left */}
            <div>
              <span
                style={{
                  display: "inline-block",
                  fontSize: 11,
                  letterSpacing: "0.25em",
                  padding: "6px 12px",
                  marginBottom: 20,
                  color: "#FFFFFF",
                  border: "1px solid #FFFFFF22",
                }}
              >
                {f.tag}
              </span>

              <h3
                style={{
                  fontSize: "clamp(2rem, 5vw, 4.5rem)",
                  fontWeight: 900,
                  lineHeight: 1,
                  textTransform: "uppercase",
                  marginBottom: 20,
                  whiteSpace: "pre-line",
                  color: "#FFFFFF",
                }}
              >
                {f.headline}
              </h3>

              <p
                style={{
                  color: "#888888",
                  fontSize: 15,
                  lineHeight: 1.75,
                  marginBottom: 28,
                }}
              >
                {f.desc}
              </p>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 12,
                  marginBottom: 28,
                }}
              >
                {f.stats.map((s, i) => (
                  <div
                    key={i}
                    style={{
                      background: "#161616",
                      border: "1px solid #2A2A2A",
                      padding: 16,
                    }}
                  >
                    <p
                      style={{
                        color: "#888888",
                        fontSize: 11,
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        marginBottom: 4,
                      }}
                    >
                      {s.label}
                    </p>

                    <p
                      style={{
                        fontWeight: 900,
                        fontSize: 24,
                        color: "#FFFFFF",
                      }}
                    >
                      {s.value}
                    </p>
                  </div>
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                style={{
                  background: "#FFFFFF",
                  color: "#000000",
                  fontWeight: 700,
                  fontSize: 14,
                  padding: "12px 24px",
                  border: "none",
                  cursor: "pointer",
                  boxShadow:
                    "4px 4px 0px rgba(255,255,255,0.15)",
                  transition:
                    "transform 0.12s ease, box-shadow 0.12s ease",
                }}
              >
                Explore {f.title} →
              </motion.button>
            </div>

            {/* Right */}
            <div>
              <div
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid #2A2A2A",
                  padding: 32,
                  position: "relative",
                  overflow: "hidden",
                  boxShadow:
                    "8px 8px 0px rgba(255,255,255,0.08)",
                }}
              >

                {/* Glow */}
                <div
                  style={{
                    position: "absolute",
                    top: -20,
                    right: -20,
                    width: 160,
                    height: 160,
                    borderRadius: "50%",
                    background: "#FFFFFF",
                    opacity: 0.08,
                    filter: "blur(50px)",
                    pointerEvents: "none",
                  }}
                />

                <div style={{ position: "relative", zIndex: 1 }}>

                  {/* Header */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      marginBottom: 24,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                      }}
                    >
                      <div
                        style={{
                          width: 40,
                          height: 40,
                          background: "rgba(255,255,255,0.05)",
                          border: "1px solid #FFFFFF22",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <f.icon style={{ color: "#FFFFFF" }} />
                      </div>

                      <div>
                        <p
                          style={{
                            color: "#888888",
                            fontSize: 11,
                            letterSpacing: "0.1em",
                          }}
                        >
                          FEATURE
                        </p>

                        <p
                          style={{
                            color: "#FFFFFF",
                            fontWeight: 700,
                            fontSize: 14,
                          }}
                        >
                          {f.title}
                        </p>
                      </div>
                    </div>

                    <span
                      style={{
                        color: "#2A2A2A",
                        fontSize: 12,
                      }}
                    >
                      CRED
                    </span>
                  </div>

                  {/* Graph */}
                  <p
                    style={{
                      color: "#888888",
                      fontSize: 11,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      marginBottom: 10,
                    }}
                  >
                    MONTHLY ACTIVITY
                  </p>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-end",
                      gap: 6,
                      height: 80,
                      marginBottom: 20,
                    }}
                  >
                    {[40, 65, 50, 80, 60, 90, 75].map((h, i) => (
                      <motion.div
                        key={i}
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        transition={{
                          delay: i * 0.06,
                          duration: 0.5,
                        }}
                        style={{
                          flex: 1,
                          borderRadius: 2,
                          background:
                            i === 5
                              ? "#FFFFFF"
                              : "rgba(255,255,255,0.15)",
                        }}
                      />
                    ))}
                  </div>

                  {/* Bottom */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      borderTop: "1px solid #2A2A2A",
                      paddingTop: 16,
                    }}
                  >
                    <div>
                      <p
                        style={{
                          color: "#888888",
                          fontSize: 11,
                        }}
                      >
                        CRED COINS
                      </p>

                      <p
                        style={{
                          fontWeight: 900,
                          fontSize: 26,
                          color: "#FFFFFF",
                          marginTop: 2,
                        }}
                      >
                        12,480
                      </p>
                    </div>

                    <div style={{ textAlign: "right" }}>
                      <p
                        style={{
                          color: "#888888",
                          fontSize: 11,
                        }}
                      >
                        CREDIT SCORE
                      </p>

                      <p
                        style={{
                          fontWeight: 900,
                          fontSize: 24,
                          color: "#FFFFFF",
                          marginTop: 2,
                        }}
                      >
                        825
                      </p>
                    </div>
                  </div>

                </div>
              </div>
            </div>

          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}