import type { ReactNode } from "react";

type Props = { id?: string; title: string; subtitle?: string; children: ReactNode };

export function Section({ id, title, subtitle, children }: Props) {
  return (
    <section id={id} className="rounded-3xl bg-[#fff8ef]/85 p-6 text-[#3b2417] shadow-xl backdrop-blur md:p-10">
      <h2 className="text-3xl font-bold">{title}</h2>
      {subtitle && <p className="mt-1 opacity-80">{subtitle}</p>}
      <div className="mt-6">{children}</div>
    </section>
  );
}
