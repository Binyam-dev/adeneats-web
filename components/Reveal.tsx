"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";

/**
 * Scroll-triggered entrance, once per section. A short top-to-bottom wipe
 * (clip-path) with a small lift reads as more deliberate than a plain fade.
 * The clip is removed when the wipe ends so focus rings and shadows are never
 * cut off. `amount` is low so panels taller than the viewport still trigger.
 */
const wipe: Variants = {
  hidden: { opacity: 0, y: 16, clipPath: "inset(-12% -12% 100% -12%)" },
  shown: {
    opacity: 1,
    y: 0,
    clipPath: "inset(-12% -12% -12% -12%)",
    transitionEnd: { clipPath: "none" },
  },
};

export default function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      variants={wipe}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.38, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
