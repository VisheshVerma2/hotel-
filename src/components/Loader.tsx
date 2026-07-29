"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Loader() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // One-time check on mount: skip the intro loader after the first visit
    // in this session. This is a deliberate client-only bootstrap, not a
    // sync-with-external-state loop.
    if (sessionStorage.getItem("orchha-loaded")) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setVisible(false);
      return;
    }
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) {
      sessionStorage.setItem("orchha-loaded", "1");
      setVisible(false);
      return;
    }

    let raf: number;
    const start = performance.now();
    const duration = 1800;

    function tick(now: number) {
      const p = Math.min(1, (now - start) / duration);
      setProgress(Math.round(p * 100));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        sessionStorage.setItem("orchha-loaded", "1");
        setTimeout(() => setVisible(false), 400);
      }
    }
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-8 bg-bg"
        >
          <motion.svg
            width="72"
            height="72"
            viewBox="0 0 72 72"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
          >
            <circle
              cx="36"
              cy="36"
              r="34"
              fill="none"
              stroke="var(--gold)"
              strokeWidth="0.75"
              opacity="0.4"
            />
            <path
              d="M20,50 L20,32 Q20,18 36,18 Q52,18 52,32 L52,50"
              fill="none"
              stroke="var(--gold)"
              strokeWidth="1.25"
            />
          </motion.svg>
          <p className="eyebrow">Orchha Resort</p>
          <div className="h-px w-40 overflow-hidden bg-ivory/10">
            <div
              className="h-full bg-gold transition-all duration-100"
              style={{ width: `${progress}%` }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
