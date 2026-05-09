"use client";
import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Props { onComplete: () => void; }

const bootSequence = [
  { text: "SYSTEM BOOT v3.7.1", delay: 0, color: "#00F0FF" },
  { text: "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", delay: 200, color: "#1E1E2E" },
  { text: "Initializing hardware diagnostics...", delay: 400, color: "#aaa" },
  { text: "[OK] CPU: Intel Core i9 — 100% operational", delay: 700, color: "#00F0FF" },
  { text: "[OK] RAM: 32GB DDR5 — Memory check passed", delay: 950, color: "#00F0FF" },
  { text: "[OK] NVMe SSD: 2TB — Filesystem mounted", delay: 1150, color: "#00F0FF" },
  { text: "", delay: 1350, color: "#aaa" },
  { text: "Loading security protocols...", delay: 1450, color: "#aaa" },
  { text: "[OK] Firewall: Active", delay: 1650, color: "#7A00FF" },
  { text: "[OK] Encryption: AES-256 enabled", delay: 1850, color: "#7A00FF" },
  { text: "", delay: 2000, color: "#aaa" },
  { text: "Authenticating user profile...", delay: 2100, color: "#aaa" },
  { text: "[>>>>>>>>>>>>>>>>>>>>>>>>] 100%", delay: 2300, color: "#00F0FF" },
  { text: "", delay: 2500, color: "#aaa" },
  { text: "▶ IDENTITY VERIFIED: HASEEB", delay: 2600, color: "#00F0FF" },
  { text: "▶ CLEARANCE: TECHNOLOGY CONSULTANT", delay: 2800, color: "#7A00FF" },
  { text: "", delay: 3000, color: "#aaa" },
  { text: "ACCESS GRANTED. WELCOME, HASEEB.", delay: 3100, color: "#00F0FF" },
];

export default function TerminalIntro({ onComplete }: Props) {
  const [visibleLines, setVisibleLines] = useState<number[]>([]);
  const [exiting, setExiting] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bootSequence.forEach((line, idx) => {
      setTimeout(() => {
        setVisibleLines((prev) => [...prev, idx]);
        if (containerRef.current) containerRef.current.scrollTop = containerRef.current.scrollHeight;
      }, line.delay);
    });
    setTimeout(() => { setExiting(true); setTimeout(onComplete, 700); }, 4000);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div className="fixed inset-0 z-50 flex items-center justify-center bg-black"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.02 }} transition={{ duration: 0.6 }}>
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center, transparent 60%, rgba(0,0,0,0.9) 100%)", pointerEvents: "none" }} />
          <div className="w-full max-w-3xl mx-auto px-6">
            <div className="flex items-center gap-2 px-4 py-3 rounded-t-lg" style={{ background: "#0d0d15", borderBottom: "1px solid rgba(0,240,255,0.15)" }}>
              <div className="w-3 h-3 rounded-full bg-red-500 opacity-70" />
              <div className="w-3 h-3 rounded-full bg-yellow-500 opacity-70" />
              <div className="w-3 h-3 rounded-full bg-green-500 opacity-70" />
              <span className="ml-3" style={{ fontFamily: "Share Tech Mono, monospace", color: "rgba(0,240,255,0.5)", fontSize: "0.7rem", letterSpacing: "0.2em" }}>
                HASEEB_SYSTEM :: BOOT_SEQUENCE
              </span>
            </div>
            <div ref={containerRef} className="p-6 rounded-b-lg" style={{ background: "rgba(8,8,16,0.98)", border: "1px solid rgba(0,240,255,0.1)", borderTop: "none", maxHeight: "60vh", overflow: "hidden", fontFamily: "Share Tech Mono, monospace" }}>
              <div className="space-y-1">
                {bootSequence.map((line, idx) => (
                  visibleLines.includes(idx) && (
                    <motion.div key={idx} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.15 }}>
                      {line.text === "" ? <div className="h-3" /> : (
                        <span style={{ color: line.color, fontSize: "0.82rem" }}>{line.text}</span>
                      )}
                    </motion.div>
                  )
                ))}
                {visibleLines.length === bootSequence.length && (
                  <div className="flex items-center gap-2 mt-1">
                    <span style={{ color: "#00F0FF", fontSize: "0.82rem" }}>root@system:~$</span>
                    <span className="terminal-cursor" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
