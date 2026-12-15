import { motion } from "framer-motion";
import { Tag } from "@/shared/components/Tag";
import type { Project } from "../types/project";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.article
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 250 }}
      className="flex flex-col rounded-2xl border border-[#c9a27e]/50 bg-white/70 p-5"
    >
      <h4 className="text-lg font-semibold">{project.name}</h4>
      <p className="mt-2 text-sm leading-relaxed">{project.summary}</p>
      <ul className="mt-3 flex flex-wrap gap-1.5">
        {project.tech.map((t) => (
          <Tag key={t} label={t} />
        ))}
      </ul>
      <div className="mt-auto flex gap-4 pt-4 text-sm font-medium">
        {project.live && <a className="underline" href={project.live} target="_blank" rel="noreferrer">Live</a>}
        {project.code && <a className="underline" href={project.code} target="_blank" rel="noreferrer">GitHub</a>}
      </div>
    </motion.article>
  );
}
