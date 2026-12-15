import { Section } from "@/shared/components/Section";
import { SkillsGrid } from "@/features/skills";
import { ABOUT_PARAGRAPHS, HIGHLIGHTS } from "../data/about";
import { HighlightCard } from "../components/HighlightCard";

export function AboutPage() {
  return (
    <Section id="about" title="About me">
      <div className="max-w-3xl space-y-3 leading-relaxed">
        {ABOUT_PARAGRAPHS.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {HIGHLIGHTS.map((h) => (
          <HighlightCard key={h.title} {...h} />
        ))}
      </div>
      <h3 className="mb-4 mt-8 text-xl font-semibold">What I work with</h3>
      <SkillsGrid />
    </Section>
  );
}
