import { motion } from "framer-motion";
import { useReveal } from "../hooks/useReveal";
import { FiShield, FiStar, FiUsers, FiAward } from "react-icons/fi";

const pillars = [
  { icon: FiShield, title: "Bank-grade Security", desc: "256-bit encryption protects every transaction you make on CRED." },
  { icon: FiStar, title: "Members Only", desc: "CRED is exclusive to high credit score holders — that's a privilege." },
  { icon: FiUsers, title: "12M+ Members", desc: "India's most trusted community of creditworthy individuals." },
  { icon: FiAward, title: "RBI Regulated", desc: "Fully compliant with all Reserve Bank of India guidelines." },
];

export default function TrustSection() {
  const ref = useReveal();

  return (
    <section className="relative bg-cred-dark py-28 px-6 overflow-hidden">
      {/* Gold divider line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-cred-gold to-transparent" />

      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div ref={ref} className="reveal text-center mb-20">
          <p className="font-mono text-cred-gold text-xs tracking-[0.3em] uppercase mb-4">
            — Why CRED —
          </p>
          <h2 className="font-display text-[clamp(2.5rem,7vw,6rem)] leading-none text-cred-white">
            NOT EVERYONE
          </h2>
          <h2 className="font-display text-[clamp(2.5rem,7vw,6rem)] leading-none gold-gradient">
            GETS IN.
          </h2>
          <p className="mt-6 text-cred-muted font-body text-lg max-w-2xl mx-auto leading-relaxed">
            CRED is built for the financially responsible. If your credit score qualifies,
            you get access to an exclusive world of rewards, cashback, and perks.
          </p>
        </div>

        {/* Pillars grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 stagger">
          {pillars.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="neopop-card glass p-8 group cursor-default"
            >
              <div className="w-12 h-12 border border-cred-gold/40 flex items-center justify-center mb-6 group-hover:border-cred-gold transition-colors duration-300">
                <p.icon className="text-cred-gold text-xl" />
              </div>
              <h3 className="font-display text-xl tracking-wide text-cred-white mb-3">
                {p.title}
              </h3>
              <p className="text-cred-muted text-sm font-body leading-relaxed">
                {p.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Big quote */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mt-24 text-center border-t border-cred-border pt-16"
        >
          <blockquote className="font-display text-[clamp(1.5rem,4vw,3rem)] text-cred-white max-w-4xl mx-auto leading-tight">
            "CRED exists for those who{" "}
            <span className="gold-gradient">choose responsibility</span>
            {" "}over impulse."
          </blockquote>
          <p className="mt-4 text-cred-muted font-mono text-sm">— Kunal Shah, Founder</p>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-cred-border to-transparent" />
    </section>
  );
}