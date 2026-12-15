import { motion } from "framer-motion";
import { STEPS } from "../data/steps";
import { useJourneyProgress } from "../hooks/useJourneyProgress";
import { JourneyStep } from "../components/JourneyStep";
import { RainLayer } from "../components/RainLayer";

export function JourneyPage() {
  const { ref, fill } = useJourneyProgress();
  return (
    <section id="journey" className="relative overflow-hidden rounded-3xl bg-[#2b3a55]/90 p-6 text-white shadow-xl backdrop-blur md:p-10">
      <RainLayer />
      <div className="relative">
        <h2 className="text-3xl font-bold">My learning journey</h2>
        <p className="mt-1 text-slate-200">One rainy step at a time, with a cup of coffee in hand.</p>
        <div ref={ref} className="relative mt-10">
          <div aria-hidden className="absolute bottom-0 left-7 top-0 w-1 -translate-x-1/2 rounded bg-white/20 md:left-1/2">
            <motion.div className="absolute inset-0 origin-top rounded bg-[#c98f5a]" style={{ scaleY: fill }} />
            <motion.span
              className="absolute left-1/2 h-3 w-1.5 -translate-x-1/2 rounded-full bg-sky-300"
              animate={{ top: ["0%", "100%"] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            />
          </div>
          <ol>
            {STEPS.map((s, i) => (
              <JourneyStep key={s.id} step={s} index={i} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
