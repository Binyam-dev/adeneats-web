"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import Container from "./Container";
import type { StoreLinks } from "@/lib/stores";

function navLinks(live: boolean) {
  return [
    ["/#ingredients", "Ingredients"],
    ["/#cook-story", "The cooks"],
    ["/#journey", live ? "How it works" : "How it will work"],
    ["/#dishes", "Meals"],
    ["/#culture", "Culture"],
  ] as const;
}

export default function Nav({ storeLinks }: { storeLinks?: StoreLinks | null }) {
  const live = Boolean(storeLinks);
  const links = navLinks(live);
  const ctaHref = live ? "/#get-app" : "/#waitlist";
  const ctaLabel = live ? "Get the app" : "Join the waitlist";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <>
    {/* Dim layer lives outside the header: its backdrop-blur would otherwise
        trap this fixed layer inside the header box. */}
    <AnimatePresence>
    {open && (
      <m.div
        key="mobile-navigation-dim"
        aria-hidden="true"
        onClick={() => setOpen(false)}
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={reduced ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 z-40 bg-black/55 lg:hidden"
      />
    )}
    </AnimatePresence>
    <div className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color,backdrop-filter] duration-300 ${scrolled || open ? "border-b border-injera/10 bg-[rgb(18_11_8_/_0.9)] shadow-2xl backdrop-blur-xl" : "bg-gradient-to-b from-black/60 to-transparent"}`}>
      <nav aria-label="Primary navigation">
        <Container className="flex min-h-[4.8rem] items-center justify-between gap-5">
          <Link href="/" className="group inline-flex min-h-11 items-center gap-3 font-display text-2xl font-semibold tracking-tight text-injera">
            <span lang="am" className="grid h-9 w-9 place-items-center rounded-full border border-gold/45 font-ethiopic text-sm text-gold transition-transform group-hover:rotate-[-8deg]">አ</span>
            <span>Aden <em className="not-italic text-gold">Eats</em></span>
          </Link>
          <div className="hidden items-center gap-1 lg:flex">
            {links.map(([href, label]) => (
              <Link key={href} href={href} className="inline-flex min-h-11 items-center rounded-full px-3 text-sm text-injera-dim transition hover:bg-injera/5 hover:text-injera">
                {label}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <Link href={ctaHref} className="hidden min-h-11 items-center rounded-full bg-gold px-5 text-sm font-bold text-teff shadow-[0_8px_28px_rgb(226_169_59_/_0.22)] sm:inline-flex">
              {ctaLabel}
            </Link>
            <button
              type="button"
              aria-expanded={open}
              aria-controls="mobile-navigation"
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setOpen((value) => !value)}
              className="grid h-11 w-11 place-items-center rounded-full border border-injera/20 text-injera lg:hidden"
            >
              {/* Blur crossfade so the icon swap never looks like a glitch. */}
              <AnimatePresence mode="popLayout" initial={false}>
                <m.span
                  key={open ? "close" : "open"}
                  aria-hidden="true"
                  className="col-start-1 row-start-1 text-xl"
                  initial={reduced ? false : { opacity: 0, filter: "blur(4px)", scale: 0.7 }}
                  animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
                  exit={reduced ? undefined : { opacity: 0, filter: "blur(4px)", scale: 0.7 }}
                  transition={{ duration: 0.16 }}
                >
                  {open ? "×" : "≡"}
                </m.span>
              </AnimatePresence>
            </button>
          </div>
        </Container>
      </nav>
      <AnimatePresence>
        {open && (
          <m.div
            key="mobile-navigation"
            id="mobile-navigation"
            // Grows out of the menu button in the top-right corner.
            style={{ transformOrigin: "calc(100% - 2.5rem) 0%" }}
            initial={reduced ? false : { opacity: 0, scale: 0.94, y: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduced ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, scale: 0.96, y: -4 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="border-t border-injera/10 bg-teff-panel-2 lg:hidden"
          >
            <Container className="grid py-5">
              {links.map(([href, label]) => (
                <Link key={href} href={href} onClick={() => setOpen(false)} className="flex min-h-12 items-center border-b border-injera/10 font-display text-xl text-injera">
                  {label}
                </Link>
              ))}
              <Link href={ctaHref} onClick={() => setOpen(false)} className="mt-5 inline-flex min-h-12 items-center justify-center rounded-full bg-gold px-6 font-bold text-teff">
                {ctaLabel}
              </Link>
            </Container>
          </m.div>
        )}
      </AnimatePresence>
    </div>
    </>
  );
}
