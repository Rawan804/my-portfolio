import { Section } from "@/shared/components/Section";
import { ProjectGroup } from "../components/ProjectGroup";
import { useProjectGroups } from "../hooks/useProjectGroups";

export function ProjectsPage() {
  const { flutter, web } = useProjectGroups();
  return (
    <Section id="projects" title="Today's Menu" subtitle="Freshly brewed projects.">
      <ProjectGroup title="Flutter apps" projects={flutter} />
      <ProjectGroup title="Web apps" projects={web} />
    </Section>
  );
}
