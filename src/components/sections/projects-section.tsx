"use client";

import { ExternalLink, Github } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { Project } from "@/types/portfolio";
import { urlFor } from "@/sanity/lib/image";
import Image from "next/image";

function truncateText(text: string, maxLength = 120) {
  if (!text) return "";
  return text.length > maxLength ? `${text.slice(0, maxLength).trim()}...` : text;
}

export function ProjectsSection({ projects }: { projects: Project[] }) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <motion.section
      id="projects"
      className="py-24"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55 }}
    >
      <h2 className="text-3xl font-semibold text-foreground md:text-4xl">Projects</h2>
      <p className="mt-4 text-foreground/70">
        Each project includes: Title, short Description, Image, Tech stack, and interactive UI animations.
      </p>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <motion.article
            key={project._id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -8, scale: 1.01 }}
            transition={{ type: "spring", stiffness: 250, damping: 20 }}
            className="rounded-2xl border border-black/10 bg-white/40 p-6 backdrop-blur dark:border-white/20 dark:bg-white/10"
          >
            {project.image && (
              <motion.div whileHover={{ scale: 1.03 }} className="relative mb-4 h-48 overflow-hidden rounded-xl">
                <Image
                  src={urlFor(project.image).width(800).height(500).url()}
                  alt={project.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </motion.div>
            )}
            <h3 className="text-xl font-medium text-foreground">{project.title}</h3>
            <p className="mt-3 text-foreground/70">{truncateText(project.description, 140)}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-fuchsia-100 px-3 py-1 text-xs text-fuchsia-700 dark:bg-white/10 dark:text-fuchsia-100"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div className="mt-6 flex items-center gap-4">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  className="inline-flex items-center gap-2 text-pink-200 hover:text-pink-100"
                  rel="noreferrer"
                >
                  <ExternalLink size={16} /> Live Demo
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  className="inline-flex items-center gap-2 text-violet-700 hover:text-violet-800 dark:text-violet-200 dark:hover:text-violet-100"
                  rel="noreferrer"
                >
                  <Github size={16} /> Code
                </a>
              )}
              <motion.button
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedProject(project)}
                className="ml-auto rounded-full bg-black/5 px-4 py-1.5 text-sm text-foreground hover:bg-black/10 dark:bg-white/10 dark:hover:bg-white/20"
              >
                Details
              </motion.button>
            </div>
          </motion.article>
        ))}
      </div>

      {selectedProject && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-5" onClick={() => setSelectedProject(null)}>
          <div className="w-full max-w-lg rounded-2xl border border-white/20 bg-zinc-950 p-6 text-white" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-2xl font-semibold">{selectedProject.title}</h3>
            <p className="mt-4 text-white/80">{truncateText(selectedProject.description, 220)}</p>
            <button className="mt-6 rounded-full bg-gradient-to-r from-pink-500 to-violet-500 px-4 py-2" onClick={() => setSelectedProject(null)}>
              Close
            </button>
          </div>
        </div>
      )}
    </motion.section>
  );
}
