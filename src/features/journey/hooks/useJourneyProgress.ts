import { useRef } from "react";
import { useScroll, useSpring } from "framer-motion";

/** Progress (0 to 1) of the journey line, driven by scrolling through the timeline. */
export function useJourneyProgress() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return { ref, fill };
}
