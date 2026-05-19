"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { useLenis } from "@/hooks/use-lenis";

export function SiteEffects() {
  useLenis();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.2 });
  const [cursor, setCursor] = useState({ x: -80, y: -80 });

  useEffect(() => {
    const onMove = (event: PointerEvent) => setCursor({ x: event.clientX, y: event.clientY });
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <>
      <motion.div
        className="fixed left-0 top-0 z-[80] h-0.5 w-full origin-left bg-gold"
        style={{ scaleX }}
        aria-hidden
      />
      <motion.div
        className="pointer-events-none fixed z-[90] hidden size-10 rounded-full border border-gold/50 mix-blend-difference md:block"
        animate={{ x: cursor.x - 20, y: cursor.y - 20 }}
        transition={{ type: "spring", stiffness: 240, damping: 24, mass: 0.4 }}
        aria-hidden
      />
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
        <span className="light-particle left-[8%] top-[18%]" />
        <span className="light-particle left-[74%] top-[22%] animation-delay-1000" />
        <span className="light-particle left-[22%] top-[72%] animation-delay-2000" />
        <span className="light-particle left-[86%] top-[78%] animation-delay-3000" />
      </div>
    </>
  );
}
