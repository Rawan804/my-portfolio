import { Section } from "@/shared/components/Section";
import { SkillGroup } from "../components/SkillGroup";
import { SKILL_GROUPS } from "../data/skills";

export function SkillsPage() {
  return (
    <Section title="Skills">
      <div className="grid gap-6 md:grid-cols-2">
        {SKILL_GROUPS.map((g) => (
          <SkillGroup key={g.title} {...g} />
        ))}
      </div>
    </Section>
  );
}
