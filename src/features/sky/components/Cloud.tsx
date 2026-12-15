import { motion, useReducedMotion } from "framer-motion";

type Props = { top: string; size: number; duration: number; offset: number };

export function Cloud({ top, size, duration, offset }: Props) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      aria-hidden
      className="fixed left-0 z-0 opacity-80"
      style={{ top, width: size }}
      animate={reduce ? { x: "30vw" } : { x: ["-25vw", "110vw"] }}
      transition={{ duration, delay: -offset, repeat: Infinity, ease: "linear" }}
    >
      <svg viewBox="0 0 120 60" fill="white">
        <circle cx="35" cy="38" r="20" />
        <circle cx="62" cy="28" r="26" />
        <circle cx="90" cy="40" r="18" />
        <rect x="20" y="38" width="85" height="20" rx="10" />
      </svg>
    </motion.div>
  );
}
