import { motion } from "framer-motion";
import type { JourneyStepData } from "../types/step";

type Props = { step: JourneyStepData; index: number };

export function JourneyStep({ step, index }: Props) {
  const left = index % 2 === 0;
  return (
    <motion.li
      initial={{ opacity: 0, x: left ? -30 : 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      className={`relative mb-10 pl-16 md:w-1/2 md:pl-0 ${left ? "md:pr-14 md:text-right" : "md:ml-auto md:pl-14"}`}
    >
      <span className={`absolute left-0 top-0 flex h-14 w-14 items-center justify-center ${left ? "md:left-auto md:right-0 md:translate-x-1/2" : "md:-translate-x-1/2"}`}>
        <svg viewBox="0 0 120 60" className="absolute inset-0 h-full w-full" fill="white" aria-hidden>
          <circle cx="35" cy="38" r="20" />
          <circle cx="62" cy="28" r="26" />
          <circle cx="90" cy="40" r="18" />
          <rect x="20" y="38" width="85" height="20" rx="10" />
        </svg>
        <span className="relative text-xl" aria-hidden>{step.icon}</span>
      </span>
      <p className="text-xs uppercase tracking-wide text-sky-200">Step {index + 1}</p>
      <h3 className="text-lg font-semibold">{step.title}</h3>
      <p className="mt-1 text-sm text-slate-200">
        {step.text}
        {step.blink && <span className="ml-1 animate-pulse">▍</span>}
      </p>
    </motion.li>
  );
}
