import { SKILL_GROUPS } from "../data/skills";
import { SkillGroup } from "./SkillGroup";

export function SkillsGrid() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {SKILL_GROUPS.map((g) => (
        <SkillGroup key={g.title} {...g} />
      ))}
    </div>
  );
}
