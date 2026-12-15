import { Tag } from "@/shared/components/Tag";

type Props = { title: string; items: string[] };

export function SkillGroup({ title, items }: Props) {
  return (
    <div>
      <h3 className="mb-2 font-semibold">{title}</h3>
      <ul className="flex flex-wrap gap-2">
        {items.map((i) => (
          <Tag key={i} label={i} />
        ))}
      </ul>
    </div>
  );
}
