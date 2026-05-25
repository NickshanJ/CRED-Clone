import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-10 left-0 w-full z-50"
    >
      <nav className="w-full flex justify-center py-6">

        {/* Center Container */}
        <div className="w-[80%] flex items-center justify-between">

          {/* Left Logo */}
          <div className="flex items-center">
            <h1 className="text-white text-3xl md:text-4xl font-black tracking-wide">
              CRED
            </h1>
          </div>

          {/* Right Card */}
          <div className="hidden md:flex items-center border border-white/10 bg-black/20 backdrop-blur-sm">

            {/* Text Area */}
            <div className="min-w-65 px-10 py-6 border-r border-white/10 text-center">
              <p className="text-[11px] tracking-[0.25em] uppercase text-white/80 leading-4">
                Cred Indusind Bank
              </p>

              <p className="text-[11px] tracking-[0.25em] uppercase text-white/80 leading-4">
                Rupay Credit Card
              </p>
            </div>

            {/* Menu Button */}
            <button className="w-24 h-24 flex items-center justify-center text-white text-4xl hover:bg-white/5 transition-all duration-300">
              <FiMenu />
            </button>
          </div>

          {/* Mobile Menu */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-white text-3xl"
          >
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-black/95 backdrop-blur-xl border-t border-white/10"
          >
            <div className="flex flex-col px-6 py-6 gap-5">

              <a
                href="#"
                className="text-white/80 text-lg hover:text-white transition-all"
              >
                About
              </a>

              <a
                href="#"
                className="text-white/80 text-lg hover:text-white transition-all"
              >
                Features
              </a>

              <a
                href="#"
                className="text-white/80 text-lg hover:text-white transition-all"
              >
                Security
              </a>

              <a
                href="#"
                className="text-white/80 text-lg hover:text-white transition-all"
              >
                Rewards
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}