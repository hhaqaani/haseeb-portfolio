"use client";
import { useState } from "react";
import TerminalIntro from "@/components/TerminalIntro";
import Cursor from "@/components/Cursor";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Timeline from "@/components/Timeline";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  const [introComplete, setIntroComplete] = useState(false);
  return (
    <>
      <Cursor />
      {!introComplete && <TerminalIntro onComplete={() => setIntroComplete(true)} />}
      {introComplete && (
        <main className="relative min-h-screen" style={{ background: "#0A0A0A" }}>
          <div className="grid-bg fixed inset-0 pointer-events-none" />
          <Nav />
          <Hero />
          <About />
          <Skills />
          <Timeline />
          <Projects />
          <Contact />
          <Footer />
        </main>
      )}
    </>
  );
}
