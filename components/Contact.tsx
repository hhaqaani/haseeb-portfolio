"use client";
import { motion } from "framer-motion";

const EMAIL = "hhaqaani@gmail.com";
const PHONE = "+919596007834";
const LINKEDIN = "https://www.linkedin.com/in/hhaqaani";
const GITHUB = "https://github.com/hhaqaani";

export default function Contact() {
  return (
    <section id="contact" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 80% 60% at 50% 100%, rgba(0,240,255,0.05) 0%, transparent 70%)" }} />
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(0,240,255,0.3), rgba(122,0,255,0.3), transparent)" }} />

      <div className="max-w-5xl mx-auto px-6 text-center">
        <motion.span className="section-label block mb-6" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          ◈ Open Channel / Secure Line
        </motion.span>

        <motion.h2 className="mb-6" style={{ fontFamily: "Orbitron, monospace", fontSize: "clamp(2.2rem, 6vw, 4.5rem)", fontWeight: 900, color: "white", lineHeight: 1.1 }}
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
          Let&apos;s Build{" "}
          <span className="glow-cyan" style={{ color: "#00F0FF" }}>Something</span>
          <br />That Lasts.
        </motion.h2>

        <motion.p className="mb-16 max-w-xl mx-auto" style={{ fontFamily: "Inter, sans-serif", fontSize: "0.95rem", color: "rgba(224,224,224,0.5)", lineHeight: 1.8 }}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>
          Whether you need a Technology Consultant, a network to harden, a system to build, or a dashboard to ship — I&apos;m ready to deploy. Let&apos;s talk.
        </motion.p>

        {/* CTA buttons */}
        <motion.div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20"
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 }}>

          {/* mailto — opens email client directly, no clipboard weirdness */}
          <motion.a
            href={`mailto:${EMAIL}`}
            className="px-8 py-4"
            style={{ fontFamily: "Orbitron, monospace", fontSize: "0.8rem", letterSpacing: "0.2em", color: "#0A0A0A", background: "linear-gradient(135deg, #00F0FF, #7A00FF)", boxShadow: "0 0 30px rgba(0,240,255,0.3)", minWidth: "220px", textAlign: "center", display: "block", textDecoration: "none" }}
            whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
            ✉ SEND MESSAGE
          </motion.a>

          {/* CV download — place your cv.pdf in /public folder */}
          <motion.a
            href="/cv.pdf"
            download="Haseeb_CV.pdf"
            className="px-8 py-4"
            style={{ fontFamily: "Orbitron, monospace", fontSize: "0.8rem", letterSpacing: "0.2em", color: "#00F0FF", border: "1px solid rgba(0,240,255,0.35)", minWidth: "220px", textAlign: "center", display: "block", textDecoration: "none" }}
            whileHover={{ boxShadow: "0 0 20px rgba(0,240,255,0.2)", backgroundColor: "rgba(0,240,255,0.05)" }}
            whileTap={{ scale: 0.97 }}>
            ↓ DOWNLOAD CV
          </motion.a>
        </motion.div>

        {/* Contact info cards */}
        <motion.div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-16"
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.5 }}>
          {[
            { label: "Email", value: EMAIL, color: "#00F0FF", href: `mailto:${EMAIL}` },
            { label: "Phone", value: PHONE, color: "#7A00FF", href: `tel:${PHONE}` },
            { label: "Status", value: "Available Now", color: "#00FF88", href: undefined },
          ].map((item) => (
            <motion.a key={item.label} href={item.href} className="p-6 relative block"
              style={{ background: "rgba(17,17,24,0.6)", border: `1px solid ${item.color}12`, textDecoration: "none", cursor: item.href ? "pointer" : "default" }}
              whileHover={item.href ? { borderColor: `${item.color}30` } : {}}>
              <div className="section-label mb-2 block" style={{ fontSize: "0.55rem" }}>{item.label}</div>
              <div style={{ fontFamily: "Share Tech Mono, monospace", color: item.color, fontSize: "0.8rem", wordBreak: "break-all" }}>{item.value}</div>
              {item.label === "Status" && (
                <motion.div className="absolute top-3 right-3 w-2 h-2 rounded-full" style={{ background: item.color }}
                  animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 2, repeat: Infinity }} />
              )}
            </motion.a>
          ))}
        </motion.div>

        {/* Social links */}
        <motion.div className="flex items-center justify-center gap-6 flex-wrap"
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.6 }}>
          {[
            { label: "LinkedIn", href: LINKEDIN },
            { label: "GitHub", href: GITHUB },
          ].map((social) => (
            <motion.a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer"
              className="group flex items-center gap-2"
              style={{ fontFamily: "Share Tech Mono, monospace", fontSize: "0.72rem", color: "rgba(224,224,224,0.4)", textDecoration: "none", letterSpacing: "0.15em" }}
              whileHover={{ color: "#00F0FF" }}>
              <span className="w-6 h-px group-hover:w-3" style={{ background: "currentColor", display: "inline-block", transition: "width 0.3s" }} />
              {social.label}
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
