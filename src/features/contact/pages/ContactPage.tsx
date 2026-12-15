import { Section } from "@/shared/components/Section";
import { SITE } from "@/shared/config/site";
import { ContactForm } from "../components/ContactForm";
import { CopyEmailButton } from "../components/CopyEmailButton";

export function ContactPage() {
  return (
    <Section title="Let's grab a coffee ☕" subtitle="Open to internships and junior roles.">
      <div className="grid gap-8 md:grid-cols-2">
        <ContactForm />
        <div className="space-y-4">
          <CopyEmailButton />
          <div className="flex gap-6 text-sm font-medium">
            <a className="underline" href={SITE.github} target="_blank" rel="noreferrer">GitHub</a>
            <a className="underline" href={SITE.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>
      </div>
    </Section>
  );
}
