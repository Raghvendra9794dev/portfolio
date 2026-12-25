"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 280, damping: 28 });
  const springY = useSpring(y, { stiffness: 280, damping: 28 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return;
    document.body.classList.add("has-cursor");

    const move = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
    };
    window.addEventListener("pointermove", move);
    return () => {
      document.body.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
    };
  }, [x, y]);

  return (
    <div className="custom-cursor">
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[80] h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--gold)]"
        style={{ x, y }}
      />
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[79] h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[rgba(224,181,106,0.55)]"
        style={{ x: springX, y: springY }}
      />
    </div>
  );
}
