"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const projects = [
  { id: "PRJ-001", title: "High-Performance Workstation Builds", category: "Hardware Engineering", color: "#00F0FF", status: "DEPLOYED", description: "Designed and assembled 50+ custom PC systems ranging from budget gaming rigs to professional 3D rendering workstations. Each build included component selection, thermal management, BIOS optimization, and stress testing.", metrics: [{ label: "Systems Built", value: "50+" }, { label: "Avg Benchmark Gain", value: "40%" }, { label: "Failure Rate", value: "0%" }], tags: ["CPU/GPU Selection", "Thermal Design", "BIOS Tuning", "Stress Testing", "Windows Setup"], highlights: ["Custom water-cooling loops for thermal-sensitive workloads", "DDR5 and PCIe 5.0 platform integration", "Multi-GPU workstation configs for ML workflows"] },
  { id: "PRJ-002", title: "World Bank Data Reporting System", category: "Data & Reporting", color: "#7A00FF", status: "LIVE", description: "Developed and maintained a SQL-based reporting infrastructure for a World Bank-funded infrastructure project at LEA Associates. Automated KPI tracking, progress reporting, and stakeholder dashboards.", metrics: [{ label: "Reports Automated", value: "12+" }, { label: "Data Accuracy", value: "99.8%" }, { label: "Time Saved/Week", value: "15hrs" }], tags: ["SQL", "MS Excel", "Power BI", "Data Validation", "KPI Dashboards"], highlights: ["Real-time project completion tracking across 6 field sites", "Automated anomaly detection flags in reporting pipelines", "Multi-stakeholder report distribution system"] },
  { id: "PRJ-003", title: "Enterprise OS Migration Protocol", category: "Systems Engineering", color: "#00F0FF", status: "COMPLETED", description: "Engineered a zero-downtime OS migration workflow for business clients transitioning from Windows 7/8 to Windows 10/11. Included full data preservation, license transfer, and rollback procedures.", metrics: [{ label: "Machines Migrated", value: "80+" }, { label: "Data Loss Incidents", value: "0" }, { label: "Avg Migration Time", value: "2hrs" }], tags: ["Windows Migration", "Data Backup", "Driver Management", "GPO", "Rollback Planning"], highlights: ["Shadow copy and incremental backup before every migration", "Automated driver pre-staging using DISM", "Full documentation package delivered post-migration"] },
  { id: "PRJ-004", title: "SMB Network Security Hardening", category: "Cybersecurity", color: "#7A00FF", status: "ONGOING", description: "Designed and implemented network security frameworks for small-to-medium businesses. Covered firewall configuration, VPN deployment, network segmentation, and vulnerability scanning with remediation plans.", metrics: [{ label: "Networks Secured", value: "15+" }, { label: "Vulnerabilities Patched", value: "200+" }, { label: "Compliance Rate", value: "95%" }], tags: ["Firewall Config", "VPN Setup", "Wireshark", "VLAN Segmentation", "Audit Reports"], highlights: ["Network topology mapping and documentation", "IDS/IPS rule configuration for perimeter defense", "Employee security awareness training materials"] },
  { id: "PRJ-005", title: "Brand Identity & Design Studio", category: "Graphic Design", color: "#00F0FF", status: "ACTIVE", description: "Delivered comprehensive graphic design services including logos, brand identity systems, professional resumes, marketing collateral, and print materials for clients across various industries.", metrics: [{ label: "Projects Completed", value: "100+" }, { label: "Client Satisfaction", value: "98%" }, { label: "Industries Served", value: "8+" }], tags: ["Adobe Photoshop", "Illustrator", "Brand Identity", "Resume Design", "Print"], highlights: ["Full brand systems with guidelines documentation", "Print-ready file delivery at professional specs", "Resume design with ATS-optimized layouts"] },
  { id: "PRJ-006", title: "IT Support Knowledge Base", category: "Documentation", color: "#7A00FF", status: "LIVE", description: "Built a structured internal knowledge base covering 100+ technical issues with step-by-step resolution guides, BSOD codes, hardware failures, and decision-tree troubleshooting flows.", metrics: [{ label: "Articles Written", value: "100+" }, { label: "Issue Categories", value: "15" }, { label: "Resolution Rate", value: "94%" }], tags: ["Technical Writing", "SOPs", "BSOD Reference", "Troubleshooting Trees", "HTML/CSS"], highlights: ["Interactive troubleshooting decision trees", "Cross-referenced with Microsoft error code database", "Available as internal portal and PDF export"] },
];

const statusColors: Record<string, string> = { DEPLOYED: "#00F0FF", LIVE: "#00FF88", COMPLETED: "#7A00FF", ONGOING: "#FFB800", ACTIVE: "#00FF88" };

function ProjectCard({ project }: { project: typeof projects[0] }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <motion.div layout className="relative overflow-hidden" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      style={{ background: "rgba(17,17,24,0.8)", border: `1px solid ${project.color}12`, backdropFilter: "blur(12px)", cursor: "pointer" }}
      whileHover={{ borderColor: `${project.color}30` }} onClick={() => setExpanded(!expanded)}>
      <motion.div className="absolute top-0 left-0 right-0 h-px" style={{ background: project.color }} animate={{ opacity: expanded ? 0.6 : 0 }} />
      <div className="relative p-8">
        <div className="flex items-start justify-between mb-4 gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span style={{ fontFamily: "Share Tech Mono, monospace", fontSize: "0.62rem", color: `${project.color}80`, letterSpacing: "0.2em" }}>{project.id}</span>
              <span style={{ fontFamily: "Share Tech Mono, monospace", fontSize: "0.55rem", color: statusColors[project.status], background: `${statusColors[project.status]}15`, border: `1px solid ${statusColors[project.status]}30`, padding: "2px 8px", letterSpacing: "0.15em" }}>● {project.status}</span>
            </div>
            <span style={{ fontFamily: "Share Tech Mono, monospace", fontSize: "0.65rem", color: project.color, opacity: 0.7, letterSpacing: "0.1em" }}>{project.category}</span>
          </div>
          <motion.div animate={{ rotate: expanded ? 45 : 0 }} transition={{ duration: 0.2 }} style={{ color: `${project.color}60`, fontFamily: "Share Tech Mono, monospace", fontSize: "1.2rem", lineHeight: 1, flexShrink: 0 }}>+</motion.div>
        </div>
        <h3 className="mb-3" style={{ fontFamily: "Orbitron, monospace", fontSize: "1rem", fontWeight: 700, color: "white", lineHeight: 1.3 }}>{project.title}</h3>
        <p style={{ fontFamily: "Inter, sans-serif", fontSize: "0.83rem", color: "rgba(224,224,224,0.5)", lineHeight: 1.7 }}>{project.description}</p>
        <div className="flex gap-6 mt-5 pt-5" style={{ borderTop: `1px solid ${project.color}0F` }}>
          {project.metrics.map(m => (
            <div key={m.label}>
              <div style={{ fontFamily: "Orbitron, monospace", fontSize: "1.1rem", fontWeight: 700, color: project.color, textShadow: `0 0 15px ${project.color}40` }}>{m.value}</div>
              <div style={{ fontFamily: "Share Tech Mono, monospace", fontSize: "0.58rem", color: "rgba(224,224,224,0.35)", letterSpacing: "0.1em", marginTop: "2px" }}>{m.label}</div>
            </div>
          ))}
        </div>
        <AnimatePresence>
          {expanded && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} style={{ overflow: "hidden" }}>
              <div className="mt-6 pt-6" style={{ borderTop: `1px solid ${project.color}12` }}>
                <p className="mb-3" style={{ fontFamily: "Share Tech Mono, monospace", fontSize: "0.62rem", color: `${project.color}80`, letterSpacing: "0.2em" }}>KEY HIGHLIGHTS</p>
                <ul className="space-y-2 mb-5">
                  {project.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span style={{ color: project.color, fontSize: "0.6rem", marginTop: "5px", flexShrink: 0 }}>▶</span>
                      <span style={{ fontFamily: "Inter, sans-serif", fontSize: "0.82rem", color: "rgba(224,224,224,0.6)", lineHeight: 1.6 }}>{h}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => <span key={tag} style={{ fontFamily: "Share Tech Mono, monospace", fontSize: "0.6rem", color: `${project.color}AA`, background: `${project.color}0D`, border: `1px solid ${project.color}18`, padding: "3px 10px" }}>{tag}</span>)}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20 text-center">
          <motion.span className="section-label block mb-4" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>◈ Case Studies / Project Archive</motion.span>
          <motion.h2 style={{ fontFamily: "Orbitron, monospace", fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 800, color: "white", marginBottom: "16px" }}
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            Selected <span style={{ color: "#7A00FF", textShadow: "0 0 30px rgba(122,0,255,0.4)" }}>Projects</span>
          </motion.h2>
          <motion.p style={{ fontFamily: "Share Tech Mono, monospace", fontSize: "0.75rem", color: "rgba(224,224,224,0.35)", letterSpacing: "0.15em" }}
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
            CLICK ANY CARD TO EXPAND CASE STUDY
          </motion.p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {projects.map(project => <ProjectCard key={project.id} project={project} />)}
        </div>
      </div>
    </section>
  );
}
