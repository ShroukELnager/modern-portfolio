"use client";

import { Experience } from "@/types/portfolio";
import { motion } from "framer-motion";

export function ExperienceSection({ experiences }: { experiences: Experience[] }) {
  return (
    <motion.section
      id="experience"
      className="py-24"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55 }}
    >
      <h2 className="text-3xl font-semibold text-foreground md:text-4xl">Experience</h2>
      <div className="mt-10 space-y-6 border-l border-foreground/20 pl-6">
        {experiences.map((item, index) => (
          <motion.div
            key={item._id}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ x: 4, scale: 1.01 }}
            className="relative rounded-2xl border border-black/10 bg-white/40 p-5 backdrop-blur dark:border-white/20 dark:bg-white/10"
          >
            <span className="absolute -left-[33px] top-7 h-3 w-3 rounded-full bg-gradient-to-r from-pink-500 to-violet-500" />
            <p className="text-sm text-violet-200">{item.duration}</p>
            <h3 className="mt-1 text-xl font-medium text-foreground">{item.role}</h3>
            <p className="text-pink-200">{item.company}</p>
            <p className="mt-3 text-foreground/75">{item.description}</p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
