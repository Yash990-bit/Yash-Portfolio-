import React from "react";
import { motion } from "framer-motion";

export function BlurFade({
  children,
  className = "",
  duration = 0.45,
  delay = 0,
  yOffset = 10,
  inView = true,
  blur = "6px",
}) {
  const variants = {
    hidden: { y: yOffset, opacity: 0, filter: `blur(${blur})` },
    visible: { y: 0, opacity: 1, filter: "blur(0px)" },
  };

  return (
    <motion.div
      initial="hidden"
      whileInView={inView ? "visible" : undefined}
      animate={!inView ? "visible" : undefined}
      viewport={{ once: true, margin: "-40px" }}
      variants={variants}
      transition={{
        delay: 0.04 + delay,
        duration,
        ease: "easeOut",
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
