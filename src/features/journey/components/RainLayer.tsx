import { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";

export function RainLayer() {
  const reduce = useReducedMotion();
  const drops = useMemo(
    () => Array.from({ length: 36 }, (_, id) => ({ id, left: Math.random() * 100, delay: Math.random() * 2, duration: 1 + Math.random() * 1.2 })),
    [],
  );
  if (reduce) return null;
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {drops.map((d) => (
        <motion.span
          key={d.id}
          className="absolute h-5 w-px bg-sky-200/50"
          style={{ left: `${d.left}%`, top: -24 }}
          animate={{ y: [0, 1600] }}
          transition={{ duration: d.duration, delay: d.delay, repeat: Infinity, ease: "linear" }}
        />
      ))}
    </div>
  );
}
