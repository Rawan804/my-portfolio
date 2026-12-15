import { motion, useReducedMotion } from "framer-motion";

type Props = { boost: boolean; onClick: () => void };

const STEAM = [
  { x: 78, d: "M0 0c-10-10 10-18 0-30" },
  { x: 100, d: "M0 0c10-10-10-18 0-30" },
  { x: 122, d: "M0 0c-10-10 10-18 0-30" },
];

export function CoffeeCup({ boost, onClick }: Props) {
  const reduce = useReducedMotion();
  return (
    <motion.button aria-label="Coffee cup" onClick={onClick} className="mx-auto block w-64" whileHover={{ rotate: -3 }} whileTap={{ scale: 0.95 }}>
      <svg viewBox="0 0 200 190">
        <defs>
          <linearGradient id="ceramic" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#e9d9c4" />
          </linearGradient>
        </defs>
        {!reduce &&
          STEAM.map((s, i) => (
            <g key={s.x} transform={`translate(${s.x} 62)`}>
              <motion.path
                d={s.d}
                fill="none"
                stroke="white"
                strokeWidth="5"
                strokeLinecap="round"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.9, 0], y: [0, -12, -24] }}
                transition={{ duration: boost ? 1.6 : 3, delay: i * 0.6, repeat: Infinity }}
              />
            </g>
          ))}
        <ellipse cx="100" cy="166" rx="84" ry="14" fill="#d9c0a0" />
        <ellipse cx="100" cy="163" rx="70" ry="10" fill="#eadbc6" />
        <path d="M160 92h12a22 22 0 0 1 0 44h-18" fill="none" stroke="#f3e8d8" strokeWidth="9" strokeLinecap="round" />
        <path d="M40 82h120v26a60 60 0 0 1-60 58 60 60 0 0 1-60-58z" fill="url(#ceramic)" />
        <ellipse cx="100" cy="82" rx="60" ry="12" fill="#6f4e37" />
        <path d="M100 84c-7-9-18-1-10 6l10 6 10-6c8-7-3-15-10-6z" fill="#f6e9d8" />
      </svg>
    </motion.button>
  );
}
