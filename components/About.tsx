"use client";
import { motion } from "framer-motion";

const pillars = [
  { id: "01", icon: "⚙️", title: "IT Support", description: "End-to-end hardware and software support — from BSOD recovery and OS migrations to network configuration and driver management. I turn chaos into uptime.", accent: "#00F0FF", tags: ["Windows", "Linux", "BSOD", "Drivers", "OS Install"] },
  { id: "02", icon: "🔐", title: "Cybersecurity", description: "Defense-in-depth mindset. Network audits, firewall configuration, vulnerability scanning, and security documentation aligned with industry best practices.", accent: "#7A00FF", tags: ["Firewalls", "Network Audit", "VPN", "Threat Analysis"] },
  { id: "03", icon: "💻", title: "Development", description: "Frontend interfaces with HTML & CSS, data management and reporting with SQL. Building clean, functional tools that serve real business needs.", accent: "#00F0FF", tags: ["HTML", "CSS", "SQL", "Dashboards", "Reporting"] },
  { id: "04", icon: "🎨", title: "Design", description: "From brand identities to professional resumes. Graphic design work that communicates clearly and leaves a lasting impression.", accent: "#7A00FF", tags: ["Photoshop", "Illustrator", "Branding", "Print"] },
];

export default function About() {
  return (
    <section id="about" className="relative py-32 overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full pointer-events-none" style={{ background: "radial-gradient(ellipse at 100% 50%, rgba(122,0,255,0.04) 0%, transparent 60%)" }} />
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20">
          <motion.span className="section-label block mb-4" initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>◈ About the System</motion.span>
          <div className="flex items-end gap-8 flex-wrap">
            <motion.h2 style={{ fontFamily: "Orbitron, monospace", fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 800, color: "white", lineHeight: 1.1 }}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              Human-Powered{" "}
              <span style={{ color: "#00F0FF", textShadow: "0 0 30px rgba(0,240,255,0.4)" }}>Technical</span>
              <br />Intelligence
            </motion.h2>
            <motion.p className="max-w-md" style={{ fontFamily: "Inter, sans-serif", fontSize: "0.95rem", color: "rgba(224,224,224,0.55)", lineHeight: 1.8 }}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>
              A Technology Consultant with 7+ years operating at the intersection of hardware engineering, network architecture, and digital security. From bare-metal builds to data pipelines—I architect systems that work.
            </motion.p>
          </div>
          <motion.div className="mt-8 h-px" style={{ background: "linear-gradient(90deg, rgba(0,240,255,0.4), rgba(122,0,255,0.4), transparent)" }}
            initial={{ scaleX: 0, originX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ delay: 0.4, duration: 0.8 }} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {pillars.map((p, idx) => (
            <motion.div key={p.id} className="relative group overflow-hidden p-8"
              initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.15, duration: 0.6 }}
              whileHover={{ y: -4 }}
              style={{ background: "rgba(17,17,24,0.8)", border: `1px solid ${p.accent === "#00F0FF" ? "rgba(0,240,255,0.12)" : "rgba(122,0,255,0.12)"}`, backdropFilter: "blur(12px)" }}>
              <div className="absolute top-0 left-0 w-8 h-8 pointer-events-none" style={{ borderTop: `1px solid ${p.accent}`, borderLeft: `1px solid ${p.accent}`, opacity: 0.6 }} />
              <div className="absolute bottom-0 right-0 w-8 h-8 pointer-events-none" style={{ borderBottom: `1px solid ${p.accent}`, borderRight: `1px solid ${p.accent}`, opacity: 0.6 }} />
              <div className="flex items-start justify-between mb-6">
                <span style={{ fontFamily: "Share Tech Mono, monospace", fontSize: "0.65rem", color: `${p.accent}99`, letterSpacing: "0.3em" }}>[{p.id}]</span>
                <span className="text-2xl">{p.icon}</span>
              </div>
              <h3 className="mb-3" style={{ fontFamily: "Orbitron, monospace", fontSize: "1.1rem", fontWeight: 700, color: p.accent, letterSpacing: "0.05em", textShadow: `0 0 20px ${p.accent}40` }}>{p.title}</h3>
              <p className="mb-6" style={{ fontFamily: "Inter, sans-serif", fontSize: "0.88rem", color: "rgba(224,224,224,0.6)", lineHeight: 1.7 }}>{p.description}</p>
              <div className="flex flex-wrap gap-2">
                {p.tags.map(tag => (
                  <span key={tag} style={{ fontFamily: "Share Tech Mono, monospace", fontSize: "0.65rem", color: `${p.accent}AA`, background: `${p.accent}10`, border: `1px solid ${p.accent}20`, padding: "2px 8px", letterSpacing: "0.1em" }}>{tag}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div className="mt-16 p-8" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 }}
          style={{ background: "rgba(17,17,24,0.5)", border: "1px solid rgba(0,240,255,0.08)" }}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="section-label mb-2 block" style={{ fontSize: "0.6rem" }}>Base Location</div>
              <div style={{ fontFamily: "Orbitron, monospace", color: "white", fontSize: "0.95rem" }}>India</div>
            </div>
            <div>
              <div className="section-label mb-2 block" style={{ fontSize: "0.6rem" }}>Primary Stack</div>
              <div style={{ fontFamily: "Share Tech Mono, monospace", color: "#00F0FF", fontSize: "0.85rem" }}>Windows · Linux · HTML · SQL</div>
            </div>
            <div>
              <div className="section-label mb-2 block" style={{ fontSize: "0.6rem" }}>Status</div>
              <div className="flex items-center gap-2">
                <motion.div className="w-2 h-2 rounded-full" style={{ background: "#00F0FF" }} animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 2, repeat: Infinity }} />
                <span style={{ fontFamily: "Share Tech Mono, monospace", color: "#00F0FF", fontSize: "0.85rem" }}>Available for Hire</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
