import { useMemo } from "react";
import { PROJECTS } from "../data/projects";

export function useProjectGroups() {
  return useMemo(
    () => ({
      flutter: PROJECTS.filter((p) => p.category === "flutter"),
      web: PROJECTS.filter((p) => p.category === "web"),
    }),
    [],
  );
}
