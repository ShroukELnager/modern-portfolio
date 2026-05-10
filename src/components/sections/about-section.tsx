"use client";

import { About } from "@/types/portfolio";
import { motion } from "framer-motion";
import { PortableText } from "@portabletext/react";

export function AboutSection({ about }: { about: About }) {
  return (
    <motion.section
      id="about"
      className="py-24"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55 }}
    >
      <h2 className="text-3xl font-semibold text-foreground md:text-4xl">About</h2>
      <div className="mt-6 max-w-3xl text-foreground/75">
        {typeof about.bio === "string" ? <p>{about.bio}</p> : <PortableText value={about.bio} />}
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <motion.div
          whileHover={{ y: -6, scale: 1.01 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="rounded-2xl border border-black/10 bg-white/40 p-6 backdrop-blur dark:border-white/20 dark:bg-white/10"
        >
          <h3 className="mb-4 text-xl font-medium text-foreground">Skills</h3>
          <div className="flex flex-wrap gap-3">
            {about.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full bg-pink-100 px-3 py-1 text-sm text-pink-700 dark:bg-white/10 dark:text-pink-200"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
        <motion.div
          whileHover={{ y: -6, scale: 1.01 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="rounded-2xl border border-black/10 bg-white/40 p-6 backdrop-blur dark:border-white/20 dark:bg-white/10"
        >
          <h3 className="mb-4 text-xl font-medium text-foreground">Technologies</h3>
          <div className="flex flex-wrap gap-3">
            {about.technologies.map((item) => (
              <span
                key={item}
                className="rounded-full bg-violet-100 px-3 py-1 text-sm text-violet-700 dark:bg-white/10 dark:text-violet-200"
              >
                {item}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
