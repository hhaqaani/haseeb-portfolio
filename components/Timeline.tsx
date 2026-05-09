"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const experiences = [
  { id: "01", role: "IT Support & Reporting Specialist", company: "LEA Associates South Asia", type: "Full-time", period: "2022 — 2024", project: "World Bank Infrastructure Project", color: "#00F0FF", side: "right", highlights: ["Data management and reporting for a World Bank-funded infrastructure development project", "Created and maintained comprehensive SQL-based reporting dashboards tracking project KPIs", "Documented technical SOPs, data flows, and operational procedures", "Managed IT support for field teams including hardware, software, and connectivity issues", "Coordinated between international stakeholders on data accuracy and system integrity"], stack: ["SQL", "MS Excel", "Data Reporting", "Documentation", "IT Support"] },
  { id: "02", role: "Freelance Technology Consultant & Designer", company: "Independent / Self-employed", type: "Freelance", period: "2017 — Present", project: "Multi-domain Technical Services", color: "#7A00FF", side: "left", highlights: ["Designed and built 50+ custom PC systems for gaming, workstations, and professional use", "Provided end-to-end IT support: OS installations, BSOD troubleshooting, hardware diagnostics", "Delivered graphic design work including logos, branding kits, and professional resumes", "Performed network setup, configuration, and security hardening for residential and SMB clients", "Technology consulting for businesses on infrastructure planning and digital transformation"], stack: ["PC Building", "Windows/Linux", "Photoshop", "Networking", "Consulting"] },
];

const certifications = [
  { name: "CompTIA IT Fundamentals", issuer: "CompTIA", color: "#00F0FF", year: "2022" },
  { name: "Google IT Support", issuer: "Google / Coursera", color: "#7A00FF", year: "2021" },
  { name: "Cisco CCNA Intro", issuer: "Cisco", color: "#00F0FF", year: "2023" },
  { name: "Cybersecurity Essentials", issuer: "Cisco NetAcad", color: "#7A00FF", year: "2023" },
  { name: "HTML & CSS Certification", issuer: "freeCodeCamp", color: "#00F0FF", year: "2022" },
];

function ExperienceCard({ exp, index }: { exp: typeof experiences[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <div ref={ref} className={`relative flex items-start gap-8 ${exp.side === "left" ? "flex-row-reverse" : "flex-row"}`}>
      <motion.div className="flex-1 max-w-xl"
        initial={{ opacity: 0, x: exp.side === "left" ? 40 : -40 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7, ease: "easeOut" }}
        style={{ background: "rgba(17,17,24,0.8)", border: `1px solid ${exp.color}18`, backdropFilter: "blur(12px)" }}>
        <div className="h-px w-full" style={{ background: `linear-gradient(90deg, transparent, ${exp.color}, transparent)`, opacity: 0.4 }} />
        <div className="p-8">
          <div className="mb-1">
            <span style={{ fontFamily: "Share Tech Mono, monospace", fontSize: "0.65rem", color: `${exp.color}99`, letterSpacing: "0.3em" }}>[{exp.id}] {exp.type.toUpperCase()} · {exp.period}</span>
          </div>
          <h3 className="mb-1" style={{ fontFamily: "Orbitron, monospace", fontSize: "1rem", fontWeight: 700, color: "white" }}>{exp.role}</h3>
          <div className="mb-1"><span style={{ fontFamily: "Share Tech Mono, monospace", color: exp.color, fontSize: "0.8rem" }}>{exp.company}</span></div>
          <span className="inline-block mb-5" style={{ fontFamily: "Share Tech Mono, monospace", fontSize: "0.65rem", color: "rgba(224,224,224,0.4)", letterSpacing: "0.1em" }}>◈ {exp.project}</span>
          <ul className="space-y-2 mb-6">
            {exp.highlights.map((h, i) => (
              <motion.li key={i} className="flex items-start gap-3" initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.3 + i * 0.08 }}>
                <span style={{ color: exp.color, fontSize: "0.6rem", marginTop: "4px", flexShrink: 0 }}>▶</span>
                <span style={{ fontFamily: "Inter, sans-serif", fontSize: "0.83rem", color: "rgba(224,224,224,0.55)", lineHeight: 1.6 }}>{h}</span>
              </motion.li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-2">
            {exp.stack.map(s => (
              <span key={s} style={{ fontFamily: "Share Tech Mono, monospace", fontSize: "0.62rem", color: `${exp.color}BB`, background: `${exp.color}0D`, border: `1px solid ${exp.color}1A`, padding: "3px 10px" }}>{s}</span>
            ))}
          </div>
        </div>
      </motion.div>
      <div className="flex flex-col items-center relative z-10">
        <motion.div className="w-4 h-4 rounded-full flex items-center justify-center" style={{ background: exp.color, boxShadow: `0 0 16px ${exp.color}, 0 0 32px ${exp.color}60` }}
          initial={{ scale: 0 }} animate={inView ? { scale: 1 } : {}} transition={{ delay: 0.2, type: "spring" }}>
          <div className="w-2 h-2 rounded-full" style={{ background: "#0A0A0A" }} />
        </motion.div>
      </div>
      <div className="flex-1 max-w-xl hidden md:block" />
    </div>
  );
}

export default function Timeline() {
  return (
    <section id="experience" className="relative py-32 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-20 text-center">
          <motion.span className="section-label block mb-4" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>◈ System Log / Work History</motion.span>
          <motion.h2 style={{ fontFamily: "Orbitron, monospace", fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 800, color: "white" }}
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            Experience <span style={{ color: "#00F0FF", textShadow: "0 0 30px rgba(0,240,255,0.4)" }}>Timeline</span>
          </motion.h2>
        </div>
        <div className="relative">
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px pointer-events-none" style={{ background: "linear-gradient(180deg, transparent, rgba(0,240,255,0.3) 20%, rgba(122,0,255,0.3) 80%, transparent)" }} />
          <div className="space-y-20">
            {experiences.map((exp, idx) => <ExperienceCard key={exp.id} exp={exp} index={idx} />)}
          </div>
        </div>
        <motion.div className="mt-28" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div className="text-center mb-12">
            <span className="section-label block mb-2">◈ Certifications & Training</span>
            <h3 style={{ fontFamily: "Orbitron, monospace", fontSize: "1.5rem", color: "white" }}>Verified Credentials</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {certifications.map((cert, idx) => (
              <motion.div key={cert.name} className="p-5 relative group" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -3 }} style={{ background: "rgba(17,17,24,0.7)", border: `1px solid ${cert.color}15` }}>
                <div className="absolute top-0 left-0 w-6 h-6 pointer-events-none" style={{ borderTop: `1px solid ${cert.color}60`, borderLeft: `1px solid ${cert.color}60` }} />
                <div className="w-1 h-1 mb-3" style={{ background: cert.color, boxShadow: `0 0 6px ${cert.color}` }} />
                <div style={{ fontFamily: "Share Tech Mono, monospace", color: "rgba(224,224,224,0.8)", fontSize: "0.82rem", marginBottom: "4px" }}>{cert.name}</div>
                <div className="flex justify-between">
                  <span style={{ fontFamily: "Share Tech Mono, monospace", color: cert.color, fontSize: "0.65rem", opacity: 0.7 }}>{cert.issuer}</span>
                  <span style={{ fontFamily: "Share Tech Mono, monospace", color: "rgba(224,224,224,0.3)", fontSize: "0.65rem" }}>{cert.year}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
