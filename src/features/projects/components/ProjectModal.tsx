import { useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/shared/components/Button";
import { Tag } from "@/shared/components/Tag";
import type { Project } from "../types/project";
import { Gallery } from "./Gallery";

type Props = { project: Project; onClose: () => void };

export function ProjectModal({ project, onClose }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const previous = document.body.style.overflow;
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={project.name}
        onClick={(e) => e.stopPropagation()}
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-[#fff8ef] p-6 text-[#3b2417] shadow-2xl md:p-8"
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <h3 className="text-2xl font-bold">{project.name}</h3>
          <button onClick={onClose} aria-label="Close" className="rounded-full px-3 py-1 text-xl hover:bg-black/5">✕</button>
        </div>
        <Gallery images={project.images ?? []} name={project.name} />
        <p className="mt-5 leading-relaxed">{project.summary}</p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-relaxed">
          {(project.details ?? []).map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <Tag key={t} label={t} />
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-3">
          {project.live && <Button href={project.live}>Live demo</Button>}
          {project.code && <Button href={project.code} variant="soft">GitHub</Button>}
          {!project.live && !project.code && <p className="text-sm opacity-70">Links coming soon.</p>}
        </div>
      </motion.div>
    </motion.div>
  );
}
