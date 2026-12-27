import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress({ className = "" }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 50,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className={`fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-cyan-400 via-purple-500 to-cyan-400 ${className}`}
      style={{ scaleX }}
    />
  );
}
