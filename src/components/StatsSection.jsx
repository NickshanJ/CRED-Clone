import { useState, useEffect } from "react";
import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";

function AnimCounter({ value, suffix, decimals = 0 }) {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.5,
  });

  useEffect(() => {
    if (!inView) return;

    let frame;
    const duration = 2200;
    const start = performance.now();

    const animate = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      setCount(
        parseFloat((eased * value).toFixed(decimals))
      );

      if (progress < 1) {
        frame = requestAnimationFrame(animate);
      } else {
        setCount(value);
      }
    };

    frame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frame);
  }, [inView, value, decimals]);

  return (
    <span ref={ref}>
      {decimals
        ? count.toFixed(decimals)
        : Math.round(count)}
      {suffix}
    </span>
  );
}

const stats = [
  {
    value: 12,
    suffix: "M+",
    label: "CRED Members",
    sub: "Creditworthy Indians",
  },
  {
    value: 4200,
    suffix: "Cr+",
    label: "Bills Paid",
    sub: "Every month",
  },
  {
    value: 4.9,
    suffix: "",
    label: "App Store Rating",
    sub: "2M+ reviews",
    decimals: 1,
  },
  {
    value: 1000,
    suffix: "+",
    label: "Brand Partners",
    sub: "Exclusive deals",
  },
];

export default function StatsSection() {
  return (
    <section
      style={{
        background: "#000000",
        position: "relative",
        overflow: "hidden",
      }}
    >

      {/* Background Glow */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse 80% 40% at 50% 50%, rgba(255,255,255,0.04), transparent)",
        }}
      />

      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: "0 24px",
        }}
      >

        {/* Heading */}
        <p
          style={{
            textAlign: "center",
            color: "#777777",
            fontSize: 11,
            letterSpacing: "0.35em",
            textTransform: "uppercase",
            paddingTop: 56,
            marginBottom: 48,
          }}
        >
          — By The Numbers —
        </p>

        {/* Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 1,
            background: "#2A2A2A",
          }}
        >
          {stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              style={{
                background: "#000000",
                padding: 40,
                textAlign: "center",
                cursor: "default",
                transition: "background 0.3s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background =
                  "#111111")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background =
                  "#000000")
              }
            >

              {/* Number */}
              <div
                style={{
                  fontSize:
                    "clamp(2.5rem, 5vw, 4.5rem)",
                  fontWeight: 900,
                  lineHeight: 1,
                  marginBottom: 8,
                  color: "#FFFFFF",
                }}
              >
                <AnimCounter
                  value={s.value}
                  suffix={s.suffix}
                  decimals={s.decimals || 0}
                />
              </div>

              {/* Label */}
              <p
                style={{
                  color: "#FFFFFF",
                  fontWeight: 600,
                  fontSize: 14,
                  marginBottom: 4,
                }}
              >
                {s.label}
              </p>

              {/* Subtext */}
              <p
                style={{
                  color: "#888888",
                  fontSize: 12,
                  letterSpacing: "0.05em",
                }}
              >
                {s.sub}
              </p>
            </motion.div>
          ))}
        </div>

        <div style={{ paddingBottom: 56 }} />
      </div>
    </section>
  );
}