"use client";

import { Hero } from "@/types/portfolio";
import { motion } from "framer-motion";

function getResumeDownloadUrl(url?: string) {
  if (!url) return "#";

  // Convert common Google Drive share links to direct download endpoint.
  const match = url.match(/\/file\/d\/([^/]+)\//) ?? url.match(/[?&]id=([^&]+)/);
  if (url.includes("drive.google.com") && match?.[1]) {
    return `https://drive.google.com/uc?export=download&id=${match[1]}`;
  }

  return url;
}

export function HeroSection({ hero }: { hero: Hero }) {
  const resumeDownloadUrl = getResumeDownloadUrl(hero.resumeUrl);

  return (
    <motion.section
      id="home"
      className="flex min-h-screen items-center pt-24"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
    >
      <div className="grid w-full gap-10 lg:grid-cols-2">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <p className="mb-3 text-sm uppercase tracking-[0.35em] text-pink-300">Developer Portfolio</p>
          <h1 className="text-4xl font-bold leading-tight text-foreground md:text-6xl">
            {hero.name}
            <span className="block bg-gradient-to-r from-pink-500 via-purple-400 to-violet-500 bg-clip-text text-transparent">
              {hero.role}
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-foreground/75">{hero.tagline}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <motion.a
              whileHover={{ scale: 1.06, y: -2 }}
              whileTap={{ scale: 0.98 }}
              href="#projects"
              className="rounded-full bg-gradient-to-r from-pink-500 to-violet-500 px-6 py-3 font-medium text-white transition"
            >
              {hero.ctaText ?? "See My Work"}
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.98 }}
              href={resumeDownloadUrl}
              download
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-foreground/30 px-6 py-3 font-medium text-foreground/90 transition hover:bg-black/5 dark:hover:bg-white/10"
            >
              Download Resume
            </motion.a>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
