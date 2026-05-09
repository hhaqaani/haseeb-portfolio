"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const skillGroups = [
  { category: "Hardware", color: "#00F0FF", skills: [{ name: "PC Building", level: 95, desc: "Custom rigs from scratch" }, { name: "Component Diagnosis", level: 90, desc: "Hardware fault isolation" }, { name: "Thermal Management", level: 85, desc: "Cooling optimization" }, { name: "BIOS Configuration", level: 88, desc: "Firmware-level tuning" }] },
  { category: "Software & OS", color: "#7A00FF", skills: [{ name: "Windows (All)", level: 95, desc: "Admin & support" }, { name: "Linux", level: 75, desc: "CLI, config, servers" }, { name: "OS Migration", level: 90, desc: "Zero-downtime transitions" }, { name: "Troubleshooting", level: 95, desc: "BSOD, crashes, corruption" }] },
  { category: "Development", color: "#00F0FF", skills: [{ name: "HTML & CSS", level: 80, desc: "Semantic, responsive UIs" }, { name: "SQL", level: 78, desc: "Queries, reports, dashboards" }, { name: "Data Reporting", level: 82, desc: "Excel, dashboards, exports" }, { name: "Documentation", level: 92, desc: "SOPs, KB articles" }] },
  { category: "Network & Security", color: "#7A00FF", skills: [{ name: "Networking", level: 80, desc: "LAN/WAN, TCP/IP, DNS" }, { name: "Cybersecurity", level: 78, desc: "Threats, firewalls, audits" }, { name: "VPN & Remote", level: 82, desc: "Secure access setups" }, { name: "Network Audits", level: 75, desc: "Vulnerability assessments" }] },
];

const techBadges = ["Windows 10/11", "Linux", "BIOS/UEFI", "HTML5", "CSS3", "SQL", "Microsoft Excel", "Adobe Photoshop", "Adobe Illustrator", "TCP/IP", "DNS/DHCP", "Active Directory", "VPN", "Wireshark", "CompTIA Network+"];

function SkillBar({ skill, color, index }: { skill: { name: string; level: number; desc: string }; color: string; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div ref={ref} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
      <div className="flex justify-between items-baseline mb-2">
        <div>
          <span style={{ fontFamily: "Share Tech Mono, monospace", color: hovered ? color : "rgba(224,224,224,0.8)", fontSize: "0.8rem", letterSpacing: "0.05em", transition: "color 0.2s" }}>{skill.name}</span>
          {hovered && <motion.span className="ml-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ fontFamily: "Share Tech Mono, monospace", color: "rgba(224,224,224,0.4)", fontSize: "0.65rem" }}>// {skill.desc}</motion.span>}
        </div>
        <span style={{ fontFamily: "Orbitron, monospace", color, fontSize: "0.7rem", opacity: 0.8 }}>{skill.level}%</span>
      </div>
      <div className="h-1 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.05)" }}>
        <motion.div className="h-full rounded-full" style={{ background: `linear-gradient(90deg, ${color}, ${color}99)`, boxShadow: `0 0 8px ${color}60` }}
          initial={{ width: 0 }} animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
          transition={{ delay: 0.3 + index * 0.1, duration: 1, ease: "easeOut" }} />
      </div>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20 text-center">
          <motion.span className="section-label block mb-4" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>◈ Technical Proficiency Matrix</motion.span>
          <motion.h2 style={{ fontFamily: "Orbitron, monospace", fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 800, color: "white" }}
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            Core <span style={{ color: "#7A00FF", textShadow: "0 0 30px rgba(122,0,255,0.4)" }}>Skill</span> Systems
          </motion.h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-20">
          {skillGroups.map((group, gIdx) => (
            <motion.div key={group.category} className="p-8" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: gIdx * 0.15 }}
              style={{ background: "rgba(17,17,24,0.7)", border: `1px solid ${group.color}18`, backdropFilter: "blur(12px)" }}>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-1 h-6" style={{ background: group.color, boxShadow: `0 0 8px ${group.color}` }} />
                <span style={{ fontFamily: "Orbitron, monospace", color: group.color, fontSize: "0.75rem", letterSpacing: "0.2em", fontWeight: 600 }}>{group.category.toUpperCase()}</span>
              </div>
              <div className="space-y-5">
                {group.skills.map((skill, sIdx) => <SkillBar key={skill.name} skill={skill} color={group.color} index={sIdx} />)}
              </div>
            </motion.div>
          ))}
        </div>
        <motion.div className="text-center" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>
          <p className="section-label mb-8 block" style={{ fontSize: "0.65rem" }}>Tools & Technologies</p>
          <div className="flex flex-wrap justify-center gap-3">
            {techBadges.map((badge, idx) => (
              <motion.span key={badge} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: idx * 0.04 }}
                whileHover={{ scale: 1.08, boxShadow: "0 0 12px rgba(0,240,255,0.3)", color: "#00F0FF" }}
                style={{ fontFamily: "Share Tech Mono, monospace", fontSize: "0.72rem", color: "rgba(224,224,224,0.5)", background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", padding: "6px 14px", letterSpacing: "0.08em", cursor: "default", transition: "all 0.2s" }}>
                {badge}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
