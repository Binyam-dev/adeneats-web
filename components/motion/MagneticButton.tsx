"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type PointerEvent,
  type ReactNode,
} from "react";
import { magneticOffset } from "@/lib/motion";

const SPRING = { stiffness: 260, damping: 20, mass: 0.6 };
const MAX_SHIFT_PX = 6;

type Magnet = { x: MotionValue<number>; y: MotionValue<number>; active: boolean };
const MagnetContext = createContext<Magnet | null>(null);

/**
 * Lets a primary button lean a few pixels toward the mouse. Only runs with a
 * fine pointer that can hover (desktop mice and trackpads); touch screens and
 * Reduce Motion get the plain button. The shift is capped at 6px so the
 * target never runs away from the pointer. Wrap the button's text in
 * <MagneticLabel> to make it move half as far as the button, for depth.
 */
export default function MagneticButton({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const [finePointer, setFinePointer] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, SPRING);
  const springY = useSpring(y, SPRING);

  useEffect(() => {
    const query = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setFinePointer(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const active = finePointer && !reduced;

  function handleMove(event: PointerEvent<HTMLSpanElement>) {
    if (!active || event.pointerType !== "mouse") return;
    const offset = magneticOffset(
      { x: event.clientX, y: event.clientY },
      event.currentTarget.getBoundingClientRect(),
      0.25,
      MAX_SHIFT_PX,
    );
    x.set(offset.x);
    y.set(offset.y);
  }

  function reset() {
    x.set(0);
    y.set(0);
  }

  return (
    <MagnetContext.Provider value={{ x: springX, y: springY, active }}>
      <motion.span
        className={`inline-flex ${className}`}
        style={active ? { x: springX, y: springY } : undefined}
        onPointerMove={handleMove}
        onPointerLeave={reset}
        onBlur={reset}
      >
        {children}
      </motion.span>
    </MagnetContext.Provider>
  );
}

/** Button text that follows the magnet at half strength. */
export function MagneticLabel({ children }: { children: ReactNode }) {
  const magnet = useContext(MagnetContext);
  const fallback = useMotionValue(0);
  const labelX = useTransform(magnet?.x ?? fallback, (value) => value * 0.5);
  const labelY = useTransform(magnet?.y ?? fallback, (value) => value * 0.5);
  if (!magnet?.active) return <span className="inline-flex items-center">{children}</span>;
  return (
    <motion.span className="inline-flex items-center" style={{ x: labelX, y: labelY }}>
      {children}
    </motion.span>
  );
}
