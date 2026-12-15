import { motion } from "framer-motion";
import { useSkyScroll } from "../hooks/useSkyScroll";
import { Sun } from "./Sun";
import { Cloud } from "./Cloud";
import { ScrollCloud } from "./ScrollCloud";

const CLOUDS = [
  { top: "10%", size: 160, duration: 70, offset: 10 },
  { top: "32%", size: 110, duration: 95, offset: 50 },
  { top: "58%", size: 200, duration: 120, offset: 80 },
  { top: "80%", size: 130, duration: 85, offset: 30 },
];

export function Sky() {
  const { skyColor, sunY, sunOpacity, cloudY } = useSkyScroll();
  return (
    <>
      <motion.div className="fixed inset-0 -z-10" style={{ backgroundColor: skyColor }} />
      <Sun y={sunY} opacity={sunOpacity} />
      {CLOUDS.map((c) => (
        <Cloud key={c.top} {...c} />
      ))}
      <ScrollCloud y={cloudY} />
    </>
  );
}
