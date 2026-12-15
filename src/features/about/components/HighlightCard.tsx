type Props = { icon: string; title: string; text: string };

export function HighlightCard({ icon, title, text }: Props) {
  return (
    <div className="rounded-2xl border border-[#c9a27e]/50 bg-white/70 p-4">
      <p className="text-2xl" aria-hidden>{icon}</p>
      <h3 className="mt-1 font-semibold">{title}</h3>
      <p className="mt-1 text-sm">{text}</p>
    </div>
  );
}
