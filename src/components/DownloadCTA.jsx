import { motion } from "framer-motion";
import { SiGoogleplay, SiAppstore } from "react-icons/si";
import { FiArrowRight } from "react-icons/fi";

export default function DownloadCTA() {
  return (
    <section
      style={{
        background: "#000000",
        padding: "96px 24px",
        position: "relative",
        overflow: "hidden",
      }}
    >

      {/* Background Text */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          pointerEvents: "none",
          overflow: "hidden",
        }}
      >
        <span
          style={{
            fontWeight: 900,
            fontSize: "20vw",
            color: "rgba(255,255,255,0.02)",
            lineHeight: 1,
            userSelect: "none",
            whiteSpace: "nowrap",
          }}
        >
          CRED
        </span>
      </div>

      {/* Glow */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          width: 600,
          height: 200,
          background:
            "radial-gradient(ellipse, rgba(255,255,255,0.08), transparent)",
          borderRadius: "50%",
          filter: "blur(80px)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: 760,
          margin: "0 auto",
          textAlign: "center",
        }}
      >

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >

          {/* Top Text */}
          <p
            style={{
              color: "#777777",
              fontSize: 11,
              letterSpacing: "0.35em",
              textTransform: "uppercase",
              marginBottom: 20,
            }}
          >
            — Join The Club —
          </p>

          {/* Heading */}
          <h2
            style={{
              fontSize: "clamp(3rem, 10vw, 8rem)",
              fontWeight: 900,
              lineHeight: 0.9,
              color: "#FFFFFF",
              textTransform: "uppercase",
            }}
          >
            Join The
          </h2>

          <h2
            style={{
              fontSize: "clamp(3rem, 10vw, 8rem)",
              fontWeight: 900,
              lineHeight: 0.9,
              textTransform: "uppercase",
              marginBottom: 24,
              color: "#FFFFFF",
            }}
          >
            Privileged.
          </h2>

          {/* Description */}
          <p
            style={{
              color: "#888888",
              fontSize: 17,
              maxWidth: 480,
              margin: "0 auto 36px",
              lineHeight: 1.7,
            }}
          >
            Check your credit score eligibility,
            join CRED, and start earning rewards
            on every bill payment.
          </p>

          {/* Buttons */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "center",
              gap: 14,
              marginBottom: 36,
            }}
          >

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              style={{
                fontSize: 15,
                padding: "14px 28px",
                display: "flex",
                alignItems: "center",
                gap: 8,
                background: "#FFFFFF",
                color: "#000000",
                border: "none",
                cursor: "pointer",
                fontWeight: 700,
              }}
            >
              <SiAppstore />
              Download on iOS
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              style={{
                fontSize: 15,
                padding: "13px 28px",
                display: "flex",
                alignItems: "center",
                gap: 8,
                background: "transparent",
                color: "#FFFFFF",
                border: "1px solid #FFFFFF22",
                cursor: "pointer",
                fontWeight: 600,
              }}
            >
              <SiGoogleplay style={{ color: "#FFFFFF" }} />
              Get on Android
            </motion.button>

          </div>

          {/* Bottom Card */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 20,
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.12)",
              padding: "20px 28px",
            }}
          >

            {/* Left */}
            <div style={{ textAlign: "left" }}>
              <p
                style={{
                  color: "#888888",
                  fontSize: 11,
                  marginBottom: 4,
                  letterSpacing: "0.1em",
                }}
              >
                MINIMUM CREDIT SCORE
              </p>

              <p
                style={{
                  color: "#FFFFFF",
                  fontWeight: 900,
                  fontSize: 32,
                }}
              >
                750+
              </p>
            </div>

            <div
              style={{
                width: 1,
                height: 44,
                background: "#2A2A2A",
              }}
            />

            {/* Right */}
            <div style={{ textAlign: "left" }}>
              <p
                style={{
                  color: "#FFFFFF",
                  fontSize: 14,
                  fontWeight: 600,
                }}
              >
                Check eligibility free
              </p>

              <a
                href="#"
                style={{
                  color: "#FFFFFF",
                  fontSize: 12,
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                  marginTop: 4,
                  textDecoration: "none",
                }}
              >
                Free credit check
                <FiArrowRight />
              </a>
            </div>

          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}