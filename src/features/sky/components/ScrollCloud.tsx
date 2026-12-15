import { motion, type MotionValue } from "framer-motion";

/** A cloud that rides down the right edge as you scroll. Click to go back to top. */
export function ScrollCloud({ y }: { y: MotionValue<string> }) {
  return (
    <motion.button
      aria-label="Scroll to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed right-2 top-[8vh] z-30 w-14 cursor-pointer drop-shadow-md"
      style={{ y }}
      whileHover={{ scale: 1.15 }}
    >
      <svg viewBox="0 0 120 60" fill="white">
        <circle cx="35" cy="38" r="20" />
        <circle cx="62" cy="28" r="26" />
        <circle cx="90" cy="40" r="18" />
        <rect x="20" y="38" width="85" height="20" rx="10" />
      </svg>
    </motion.button>
  );
}
