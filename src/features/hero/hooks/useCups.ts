import { useState } from "react";

const BASE_CUPS = 3;

export function useCups() {
  const [cups, setCups] = useState(BASE_CUPS);
  const [boost, setBoost] = useState(false);

  const sip = () => {
    setCups((c) => c + 1);
    setBoost(true);
    window.setTimeout(() => setBoost(false), 3000);
  };

  return { cups, boost, sip };
}
