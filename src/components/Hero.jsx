import { motion } from "framer-motion";
import heroBg from "../assets/hero-desktop-fallback.webp";

const stagger = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.3,
    },
  },
};

const item = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Hero() {
  return (
    <section
      className="relative min-h-screen overflow-hidden flex items-center justify-center px-6"
      style={{
        backgroundImage: `url(${heroBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/60 z-0" />

      {/* Main Content */}
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="relative z-10 flex flex-col items-center text-center max-w-6xl mx-auto pt-20"
      >
        {/* Heading */}
        <motion.div variants={item} className="space-y-2">
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-[7rem] font-serif font-bold leading-none tracking-tight text-white">
            crafted for the
          </h1>

          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-[7rem] font-serif font-bold leading-none tracking-tight text-white">
            creditworthy
          </h1>
        </motion.div>

        {/* Subtext */}
        <motion.p variants={item}
          className="mt-10 text-gray-300 text-base md:text-2xl max-w-3xl leading-relaxed">
          CRED is a members-only club that enables the trustworthy
          to make financial progress.
        </motion.p>
      </motion.div>

      {/* QR Download Card */}
      <div className="hidden lg:flex absolute bottom-16 right-16 bg-black/70 border border-white/10 backdrop-blur-md px-6 py-5 items-center gap-5 z-10">
        {/* Fake QR */}
        <div className="w-20 h-20 bg-white flex items-center justify-center text-black text-xs font-bold">
          QR
        </div>

        <div>
          <p className="text-white text-2xl leading-tight font-light">
            download
            <br />
            CRED
          </p>
        </div>
      </div>
    </section>
  );
}