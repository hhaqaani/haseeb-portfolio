"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const roles = ["Technology Consultant", "System Architect", "IT Support Specialist", "PC Builder", "Cybersecurity Analyst", "Network Engineer"];

function useTypewriter(texts: string[], speed = 60, pause = 1800) {
  const [displayText, setDisplayText] = useState("");
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = texts[textIndex];
    let timeout: NodeJS.Timeout;
    if (!deleting && charIndex < current.length) timeout = setTimeout(() => setCharIndex(c => c + 1), speed);
    else if (!deleting && charIndex === current.length) timeout = setTimeout(() => setDeleting(true), pause);
    else if (deleting && charIndex > 0) timeout = setTimeout(() => setCharIndex(c => c - 1), speed / 2);
    else if (deleting && charIndex === 0) { setDeleting(false); setTextIndex(t => (t + 1) % texts.length); }
    setDisplayText(current.slice(0, charIndex));
    return () => clearTimeout(timeout);
  }, [texts, textIndex, charIndex, deleting, speed, pause]);
  return displayText;
}

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const typedRole = useTypewriter(roles);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let animId: number;
    const particles: { x: number; y: number; vx: number; vy: number; size: number; color: string }[] = [];
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener("resize", resize);
    const colors = ["rgba(0,240,255,", "rgba(122,0,255,"];
    for (let i = 0; i < 80; i++) {
      particles.push({ x: Math.random() * canvas.width, y: Math.random() * canvas.height, vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4, size: Math.random() * 1.5 + 0.5, color: colors[Math.floor(Math.random() * colors.length)] });
    }
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color + "0.7)"; ctx.fill();
      });
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x, dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath(); ctx.moveTo(particles[i].x, particles[i].y); ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(0,240,255,${(1 - dist / 120) * 0.15})`; ctx.lineWidth = 0.5; ctx.stroke();
          }
        }
      }
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(animId); window.removeEventListener("resize", resize); };
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" style={{ opacity: 0.6 }} />
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(0,240,255,0.04) 0%, transparent 70%)" }} />

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <motion.div className="section-label mb-6 block" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          ◈ SYSTEM ARCHITECT INTERFACE v1.0 ◈
        </motion.div>

        <motion.h1 className="mb-4" style={{ fontFamily: "Orbitron, monospace", fontSize: "clamp(2.5rem, 8vw, 7rem)", fontWeight: 900, lineHeight: 1.05 }}
          initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.8 }}>
          <span className="block text-white">HASEEB</span>
          <span className="block glow-cyan" style={{ color: "#00F0FF", fontSize: "0.55em" }}>// SYSTEM ARCHITECT</span>
        </motion.h1>

        <motion.div className="flex items-center justify-center gap-4 mb-8" initial={{ opacity: 0, scaleX: 0 }} animate={{ opacity: 1, scaleX: 1 }} transition={{ delay: 0.7 }}>
          <div className="h-px flex-1 max-w-xs" style={{ background: "linear-gradient(90deg, transparent, rgba(0,240,255,0.5))" }} />
          <div className="w-2 h-2 rotate-45" style={{ background: "#00F0FF", boxShadow: "0 0 8px #00F0FF" }} />
          <div className="h-px flex-1 max-w-xs" style={{ background: "linear-gradient(270deg, transparent, rgba(0,240,255,0.5))" }} />
        </motion.div>

        <motion.p className="mb-4" style={{ fontFamily: "Share Tech Mono, monospace", fontSize: "clamp(0.9rem, 2.5vw, 1.25rem)", color: "rgba(224,224,224,0.7)", letterSpacing: "0.1em" }}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}>
          I Build, Secure &amp; Optimize Digital Systems
        </motion.p>

        <motion.div className="mb-12 h-8 flex items-center justify-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}>
          <span style={{ fontFamily: "Share Tech Mono, monospace", fontSize: "1rem", color: "rgba(0,240,255,0.8)" }}>
            &gt; {mounted ? typedRole : roles[0]}
            <span className="terminal-cursor" style={{ width: "8px", height: "1em" }} />
          </span>
        </motion.div>

        <motion.div className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3 }}>
          <motion.a href="#about" className="px-8 py-4 text-sm tracking-widest"
            style={{ fontFamily: "Orbitron, monospace", color: "#0A0A0A", background: "linear-gradient(135deg, #00F0FF, #7A00FF)", boxShadow: "0 0 30px rgba(0,240,255,0.4)", letterSpacing: "0.2em", textDecoration: "none", display: "block" }}
            whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
            ACCESS SYSTEM
          </motion.a>
          <motion.a href="#projects" className="px-8 py-4 text-sm tracking-widest"
            style={{ fontFamily: "Orbitron, monospace", color: "#00F0FF", border: "1px solid rgba(0,240,255,0.4)", letterSpacing: "0.2em", textDecoration: "none", display: "block" }}
            whileHover={{ boxShadow: "0 0 20px rgba(0,240,255,0.25)", backgroundColor: "rgba(0,240,255,0.05)" }}
            whileTap={{ scale: 0.97 }}>
            VIEW WORK
          </motion.a>
        </motion.div>

        <motion.div className="mt-20 flex items-center justify-center gap-12 flex-wrap" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }}>
          {[{ value: "7+", label: "Years Experience" }, { value: "50+", label: "PC Builds" }, { value: "100+", label: "Issues Resolved" }, { value: "5+", label: "Certifications" }].map(stat => (
            <div key={stat.label} className="text-center">
              <div className="glow-cyan" style={{ fontFamily: "Orbitron, monospace", fontSize: "1.8rem", fontWeight: 700, color: "#00F0FF" }}>{stat.value}</div>
              <div style={{ fontFamily: "Share Tech Mono, monospace", fontSize: "0.65rem", color: "rgba(224,224,224,0.4)", letterSpacing: "0.2em", textTransform: "uppercase", marginTop: "4px" }}>{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        animate={{ y: [0, 6, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}>
        <span style={{ fontFamily: "Share Tech Mono, monospace", fontSize: "0.6rem", color: "rgba(0,240,255,0.4)", letterSpacing: "0.3em" }}>SCROLL</span>
        <div className="w-px h-8" style={{ background: "linear-gradient(180deg, rgba(0,240,255,0.4), transparent)" }} />
      </motion.div>
    </section>
  );
}
