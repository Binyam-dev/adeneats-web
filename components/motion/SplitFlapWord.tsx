"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { splitFlapSequence } from "@/lib/motion";

const STEP_MS = 900;

/**
 * Airport-board style word that flips through `words` once and then rests on
 * the first one. The full run ends under 5 seconds, so it needs no pause
 * control (WCAG 2.2.2). Screen readers get one plain sentence instead of the
 * changing word, and Reduce Motion shows the first word with no flipping.
 */
export default function SplitFlapWord({
  words,
  srLabel,
  className = "",
}: {
  words: readonly string[];
  srLabel: string;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const sequence = useMemo(() => splitFlapSequence(words, STEP_MS), [words]);
  const [step, setStep] = useState(0);
  const longest = useMemo(
    () => sequence.reduce((a, b) => (b.length > a.length ? b : a), ""),
    [sequence],
  );

  useEffect(() => {
    if (reduced || sequence.length < 2) return;
    if (typeof document !== "undefined" && document.visibilityState === "hidden") return;
    if (step >= sequence.length - 1) return;
    const timer = window.setTimeout(() => setStep((value) => value + 1), STEP_MS);
    return () => window.clearTimeout(timer);
  }, [reduced, sequence, step]);

  const word = sequence[reduced ? 0 : step] ?? "";

  return (
    <span className={`relative inline-grid align-baseline ${className}`}>
      <span className="sr-only">{srLabel}</span>
      {/* Reserves the widest word so the line never jumps. */}
      <span aria-hidden="true" className="invisible col-start-1 row-start-1 whitespace-nowrap">
        {longest}
      </span>
      <span
        aria-hidden="true"
        className="col-start-1 row-start-1 whitespace-nowrap [perspective:600px]"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={`${word}-${step}`}
            className="split-flap-face inline-block [transform-origin:50%_50%] [backface-visibility:hidden]"
            initial={reduced ? false : { rotateX: -90, opacity: 0 }}
            animate={{ rotateX: 0, opacity: 1 }}
            exit={reduced ? undefined : { rotateX: 90, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            {word}
          </motion.span>
        </AnimatePresence>
      </span>
    </span>
  );
}
