import type { Project } from "../types/project";
import { ProjectCard } from "./ProjectCard";

type Props = { title: string; projects: Project[] };

export function ProjectGroup({ title, projects }: Props) {
  return (
    <div className="mt-8 first:mt-0">
      <h3 className="mb-4 text-xl font-semibold">{title}</h3>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>
    </div>
  );
}
