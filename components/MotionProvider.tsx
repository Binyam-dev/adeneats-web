"use client";

import { LazyMotion } from "framer-motion";

const loadFeatures = () => import("./motion-features").then((mod) => mod.default);

/**
 * Wraps the site once so components can use the tiny `m` element instead of
 * the full `motion` element. `strict` throws in development if a component
 * accidentally imports `motion`, which would defeat the lazy bundle.
 */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      {children}
    </LazyMotion>
  );
}
