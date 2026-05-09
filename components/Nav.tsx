"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav className="fixed top-0 left-0 right-0 z-40"
      initial={{ y: -100, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2, duration: 0.6 }}
      style={{ background: scrolled ? "rgba(10,10,10,0.95)" : "transparent", backdropFilter: scrolled ? "blur(20px)" : "none", borderBottom: scrolled ? "1px solid rgba(0,240,255,0.1)" : "1px solid transparent" }}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3">
          <div className="w-8 h-8 flex items-center justify-center" style={{ border: "1px solid rgba(0,240,255,0.4)", boxShadow: "0 0 10px rgba(0,240,255,0.2)" }}>
            <span style={{ fontFamily: "Orbitron, monospace", color: "#00F0FF", fontSize: "0.6rem", fontWeight: 700 }}>H</span>
          </div>
          <span style={{ fontFamily: "Share Tech Mono, monospace", color: "rgba(0,240,255,0.8)", fontSize: "0.85rem", letterSpacing: "0.2em" }}>HASEEB.SYS</span>
        </a>
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item, idx) => (
            <motion.a key={item.href} href={item.href} className="relative group"
              initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + idx * 0.1 }}
              style={{ fontFamily: "Share Tech Mono, monospace", color: "rgba(224,224,224,0.6)", fontSize: "0.8rem", letterSpacing: "0.1em", textDecoration: "none" }}>
              <span className="group-hover:text-white" style={{ transition: "color 0.3s" }}>
                <span style={{ color: "rgba(0,240,255,0.5)" }}>0{idx + 1}. </span>{item.label}
              </span>
              <span className="absolute -bottom-1 left-0 w-0 h-px group-hover:w-full" style={{ background: "#00F0FF", boxShadow: "0 0 6px #00F0FF", transition: "width 0.3s" }} />
            </motion.a>
          ))}
          <motion.a href="#contact" className="px-4 py-2 text-xs tracking-widest"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
            style={{ fontFamily: "Share Tech Mono, monospace", color: "#00F0FF", border: "1px solid rgba(0,240,255,0.4)", letterSpacing: "0.15em", textDecoration: "none" }}
            whileHover={{ boxShadow: "0 0 20px rgba(0,240,255,0.3)", backgroundColor: "rgba(0,240,255,0.05)" }}>
            HIRE ME
          </motion.a>
        </div>
        <button className="md:hidden flex flex-col gap-1.5 p-2" onClick={() => setMenuOpen(!menuOpen)}>
          {[0, 1, 2].map((i) => (
            <motion.span key={i} className="block h-px w-6" style={{ background: "#00F0FF" }}
              animate={{ rotate: menuOpen && i === 0 ? 45 : menuOpen && i === 2 ? -45 : 0, y: menuOpen && i === 0 ? 8 : menuOpen && i === 2 ? -8 : 0, opacity: menuOpen && i === 1 ? 0 : 1 }} />
          ))}
        </button>
      </div>
      <AnimatePresence>
        {menuOpen && (
          <motion.div className="md:hidden" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            style={{ background: "rgba(10,10,10,0.98)", borderBottom: "1px solid rgba(0,240,255,0.1)", overflow: "hidden" }}>
            <div className="px-6 py-4 flex flex-col gap-4">
              {navItems.map((item) => (
                <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}
                  style={{ fontFamily: "Share Tech Mono, monospace", color: "rgba(224,224,224,0.7)", fontSize: "0.85rem", textDecoration: "none" }}>
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
