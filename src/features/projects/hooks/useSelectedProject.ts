import { useCallback, useState } from "react";
import type { Project } from "../types/project";

export function useSelectedProject() {
  const [selected, setSelected] = useState<Project | null>(null);
  const open = useCallback((p: Project) => setSelected(p), []);
  const close = useCallback(() => setSelected(null), []);
  return { selected, open, close };
}
