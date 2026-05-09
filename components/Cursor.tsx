"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Cursor() {
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [followerPos, setFollowerPos] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      setTimeout(() => setFollowerPos({ x: e.clientX, y: e.clientY }), 80);
    };
    const handleMouseOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      setIsHovering(!!(t.tagName === "A" || t.tagName === "BUTTON" || t.closest("a") || t.closest("button")));
    };
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);
    return () => { window.removeEventListener("mousemove", handleMouseMove); window.removeEventListener("mouseover", handleMouseOver); };
  }, []);

  return (
    <>
      <motion.div className="cursor" animate={{ left: mousePos.x - 6, top: mousePos.y - 6, scale: isHovering ? 0 : 1 }} transition={{ duration: 0.05 }} />
      <motion.div className="cursor-follower" animate={{ left: followerPos.x - 16, top: followerPos.y - 16, scale: isHovering ? 2 : 1, borderColor: isHovering ? "rgba(122,0,255,0.6)" : "rgba(0,240,255,0.3)" }} transition={{ duration: 0.12, ease: "easeOut" }} />
    </>
  );
}
