import { motion } from "framer-motion";
import {
  FiShield,
  FiLock,
  FiEye,
  FiServer,
  FiAlertCircle,
  FiCheckCircle,
} from "react-icons/fi";

const points = [
  {
    icon: FiShield,
    title: "256-bit SSL Encryption",
    desc: "All data in transit protected with bank-grade TLS.",
  },
  {
    icon: FiLock,
    title: "Secure Data Vault",
    desc: "Financial data stored in isolated encrypted containers.",
  },
  {
    icon: FiEye,
    title: "Zero Data Selling",
    desc: "CRED never sells your personal or financial data. Ever.",
  },
  {
    icon: FiServer,
    title: "RBI Compliant",
    desc: "Fully regulated under all Indian financial laws.",
  },
  {
    icon: FiAlertCircle,
    title: "Fraud Detection AI",
    desc: "Real-time AI flags suspicious activity 24/7.",
  },
  {
    icon: FiCheckCircle,
    title: "Biometric Auth",
    desc: "Face ID / fingerprint verification on every login.",
  },
];

export default function SecuritySection() {
  return (
    <section
      style={{
        background: "#111111",
        padding: "0 24px",
        position: "relative",
        overflow: "hidden",
      }}
    >

      {/* Grid Background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          opacity: 0.02,
          backgroundImage:
            "linear-gradient(#FFFFFF 1px, transparent 1px), linear-gradient(90deg, #FFFFFF 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: "64px 0",
          position: "relative",
          zIndex: 1,
        }}
      >

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 64,
            alignItems: "center",
          }}
        >

          {/* Shield Visual */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >

            <div
              style={{
                position: "relative",
                width: 256,
                height: 256,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >

              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 18,
                  repeat: Infinity,
                  ease: "linear",
                }}
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: "50%",
                  border: "1px dashed rgba(255,255,255,0.15)",
                }}
              />

              <motion.div
                animate={{ rotate: -360 }}
                transition={{
                  duration: 12,
                  repeat: Infinity,
                  ease: "linear",
                }}
                style={{
                  position: "absolute",
                  inset: "16%",
                  borderRadius: "50%",
                  border: "1px dashed rgba(255,255,255,0.25)",
                }}
              />

              <div
                style={{
                  width: 112,
                  height: 112,
                  background: "rgba(255,255,255,0.05)",
                  border: "2px solid #FFFFFF",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <FiShield
                  style={{
                    color: "#FFFFFF",
                    fontSize: 48,
                  }}
                />
              </div>
            </div>

            {/* Status */}
            <div
              style={{
                marginTop: 24,
                border: "1px solid rgba(255,255,255,0.2)",
                background: "rgba(255,255,255,0.04)",
                padding: "10px 24px",
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: "#FFFFFF",
                  display: "inline-block",
                }}
              />

              <span
                style={{
                  color: "#FFFFFF",
                  fontSize: 12,
                  letterSpacing: "0.2em",
                }}
              >
                ALL SYSTEMS SECURE
              </span>
            </div>
          </motion.div>

          {/* Content */}
          <div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              style={{ marginBottom: 32 }}
            >

              <p
                style={{
                  color: "#777777",
                  fontSize: 11,
                  letterSpacing: "0.35em",
                  textTransform: "uppercase",
                  marginBottom: 12,
                }}
              >
                — Security First —
              </p>

              <h2
                style={{
                  fontSize: "clamp(2rem, 5vw, 4.5rem)",
                  fontWeight: 900,
                  lineHeight: 0.9,
                  color: "#FFFFFF",
                  textTransform: "uppercase",
                  marginBottom: 12,
                }}
              >
                Your Money, Protected.
              </h2>

              <p
                style={{
                  color: "#888888",
                  fontSize: 15,
                  lineHeight: 1.7,
                }}
              >
                Security isn't a feature at CRED —
                it's the foundation everything is built on.
              </p>
            </motion.div>

            {/* Points */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 10,
              }}
            >
              {points.map((pt, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  style={{
                    display: "flex",
                    gap: 10,
                    padding: 14,
                    background: "#0A0A0A",
                    border: "1px solid #2A2A2A",
                    transition: "border-color 0.3s",
                    cursor: "default",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.borderColor =
                      "rgba(255,255,255,0.3)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.borderColor =
                      "#2A2A2A")
                  }
                >

                  <div
                    style={{
                      width: 32,
                      height: 32,
                      flexShrink: 0,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      border: "1px solid rgba(255,255,255,0.2)",
                      marginTop: 2,
                    }}
                  >
                    <pt.icon
                      style={{
                        color: "#FFFFFF",
                        fontSize: 14,
                      }}
                    />
                  </div>

                  <div>
                    <p
                      style={{
                        color: "#FFFFFF",
                        fontSize: 13,
                        fontWeight: 600,
                      }}
                    >
                      {pt.title}
                    </p>

                    <p
                      style={{
                        color: "#888888",
                        fontSize: 12,
                        marginTop: 2,
                        lineHeight: 1.5,
                      }}
                    >
                      {pt.desc}
                    </p>
                  </div>

                </motion.div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}