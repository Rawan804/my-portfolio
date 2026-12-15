import { useScroll, useSpring, useTransform } from "framer-motion";

/** Maps page scroll to sky colour, sun position and the scroll-cloud position. */
export function useSkyScroll() {
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  // morning -> afternoon -> sunset -> night
  const skyColor = useTransform(smooth, [0, 0.35, 0.7, 1], ["#cfe8ff", "#ffe3c2", "#f4a57a", "#1e2a4a"]);
  const sunY = useTransform(smooth, [0, 1], ["6vh", "80vh"]);
  const sunOpacity = useTransform(smooth, [0, 0.75, 1], [1, 1, 0]);
  const cloudY = useTransform(smooth, [0, 1], ["0vh", "78vh"]);

  return { skyColor, sunY, sunOpacity, cloudY };
}
