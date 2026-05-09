"use client";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="relative py-10 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(0,240,255,0.15), transparent)" }} />
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 flex items-center justify-center" style={{ border: "1px solid rgba(0,240,255,0.3)" }}>
              <span style={{ fontFamily: "Orbitron, monospace", color: "#00F0FF", fontSize: "0.5rem", fontWeight: 700 }}>H</span>
            </div>
            <span style={{ fontFamily: "Share Tech Mono, monospace", color: "rgba(0,240,255,0.5)", fontSize: "0.72rem", letterSpacing: "0.2em" }}>HASEEB.SYS</span>
          </div>
          <div style={{ fontFamily: "Share Tech Mono, monospace", color: "rgba(224,224,224,0.2)", fontSize: "0.65rem", letterSpacing: "0.1em", textAlign: "center" }}>
            © {new Date().getFullYear()} HASEEB — ALL RIGHTS RESERVED
          </div>
          <div style={{ fontFamily: "Share Tech Mono, monospace", color: "rgba(0,240,255,0.25)", fontSize: "0.62rem", letterSpacing: "0.15em" }}>
            v1.0.0 // SYSTEM ARCHITECT INTERFACE
          </div>
        </div>
      </div>
    </footer>
  );
}
