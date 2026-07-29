"use client";

import { motion, useReducedMotion } from "framer-motion";

type RevealProps = {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "mask" | "fade";
};

export default function Reveal({
  children,
  delay = 0,
  y = 40,
  className,
  as = "fade",
}: RevealProps) {
  const reduced = useReducedMotion();

  if (as === "mask") {
    return (
      <div className={`overflow-hidden ${className ?? ""}`}>
        <motion.div
          initial={{ y: reduced ? 0 : "100%" }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.2, delay, ease: [0.22, 1, 0.36, 1] }}
        >
          {children}
        </motion.div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: reduced ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
