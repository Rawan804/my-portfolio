import { SITE } from "@/shared/config/site";

const ITEMS = [
  { icon: "💼", label: "LinkedIn", value: "rawan-aidy", href: SITE.linkedin },
  { icon: "🐙", label: "GitHub", value: "Rawan804", href: SITE.github },
  { icon: "✉️", label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
  { icon: "📞", label: "Phone", value: SITE.phone, href: SITE.phoneHref },
  { icon: "📍", label: "Location", value: SITE.location, href: undefined },
];

export function ContactInfo() {
  return (
    <ul className="space-y-3">
      {ITEMS.map((i) => (
        <li key={i.label} className="flex items-center gap-3">
          <span aria-hidden className="text-xl">{i.icon}</span>
          <div>
            <p className="text-xs uppercase tracking-wide opacity-70">{i.label}</p>
            {i.href ? (
              <a className="font-medium underline" href={i.href} target={i.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">{i.value}</a>
            ) : (
              <p className="font-medium">{i.value}</p>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
