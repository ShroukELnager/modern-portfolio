"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";

export function AnimatedCursor() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const cursorX = useSpring(x, { stiffness: 350, damping: 35 });
  const cursorY = useSpring(y, { stiffness: 350, damping: 35 });

  useEffect(() => {
    const update = (event: MouseEvent) => {
      x.set(event.clientX - 10);
      y.set(event.clientY - 10);
    };
    window.addEventListener("mousemove", update);
    return () => window.removeEventListener("mousemove", update);
  }, [x, y]);

  return (
    <motion.div
      className="pointer-events-none fixed z-50 hidden h-5 w-5 rounded-full bg-gradient-to-r from-pink-500 to-violet-500 opacity-70 blur-[1px] md:block"
      style={{ x: cursorX, y: cursorY }}
    />
  );
}
