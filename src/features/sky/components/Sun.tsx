import { motion, type MotionValue } from "framer-motion";

type Props = { y: MotionValue<string>; opacity: MotionValue<number> };

export function Sun({ y, opacity }: Props) {
  return (
    <motion.div className="fixed right-[10%] top-0 z-0" style={{ y, opacity }} aria-hidden>
      <svg viewBox="0 0 120 120" className="h-28 w-28 drop-shadow-[0_0_24px_#ffd54a]">
        <motion.g
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        >
          {Array.from({ length: 12 }, (_, i) => (
            <line key={i} x1="60" y1="6" x2="60" y2="18" stroke="#ffc933" strokeWidth="5" strokeLinecap="round" transform={`rotate(${i * 30} 60 60)`} />
          ))}
        </motion.g>
        <circle cx="60" cy="60" r="28" fill="#ffd54a" />
      </svg>
    </motion.div>
  );
}
