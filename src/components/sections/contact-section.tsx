"use client";

import { Github, Linkedin, Mail, Send, Twitter } from "lucide-react";
import { motion } from "framer-motion";
import { FormEvent, useState } from "react";
import { toast } from "sonner";
import { Contact } from "@/types/portfolio";

export function ContactSection({ contact }: { contact: Contact }) {
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    const formData = new FormData(event.currentTarget);
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: formData.get("name"),
        email: formData.get("email"),
        message: formData.get("message"),
      }),
    });
    setLoading(false);

    if (response.ok) {
      toast.success("Message sent successfully.");
      event.currentTarget.reset();
      return;
    }

    const payload = await response.json().catch(() => null);
    toast.error(payload?.error ?? "Could not send message. Please try again.");
  }

  return (
    <motion.section
      id="contact"
      className="py-24"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55 }}
    >
      <h2 className="text-3xl font-semibold text-foreground md:text-4xl">Contact</h2>
      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <motion.form
          whileHover={{ y: -4, scale: 1.005 }}
          transition={{ type: "spring", stiffness: 250, damping: 20 }}
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl border border-black/10 bg-white/40 p-6 backdrop-blur dark:border-white/20 dark:bg-white/10"
        >
          <input name="name" required placeholder="Your name" className="w-full rounded-xl border border-black/10 bg-white/70 px-4 py-3 text-foreground placeholder:text-foreground/40 outline-none focus:ring-2 focus:ring-pink-500 dark:border-white/20 dark:bg-black/30 dark:text-white dark:placeholder:text-white/40" />
          <input name="email" type="email" required placeholder="Your email" className="w-full rounded-xl border border-black/10 bg-white/70 px-4 py-3 text-foreground placeholder:text-foreground/40 outline-none focus:ring-2 focus:ring-pink-500 dark:border-white/20 dark:bg-black/30 dark:text-white dark:placeholder:text-white/40" />
          <textarea name="message" required placeholder="Your message" rows={5} className="w-full rounded-xl border border-black/10 bg-white/70 px-4 py-3 text-foreground placeholder:text-foreground/40 outline-none focus:ring-2 focus:ring-pink-500 dark:border-white/20 dark:bg-black/30 dark:text-white dark:placeholder:text-white/40" />
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.98 }}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-violet-500 px-5 py-2.5 text-white disabled:opacity-70"
          >
            <Send size={16} />
            {loading ? "Sending..." : "Send Message"}
          </motion.button>
        </motion.form>
        <motion.div
          whileHover={{ y: -4, scale: 1.005 }}
          transition={{ type: "spring", stiffness: 250, damping: 20 }}
          className="rounded-2xl border border-black/10 bg-white/40 p-6 backdrop-blur dark:border-white/20 dark:bg-white/10"
        >
          <p className="mb-5 text-foreground/80">Let&apos;s build something remarkable together.</p>
          <div className="space-y-4">
            <a href={`mailto:${contact.email}`} className="flex items-center gap-3 text-foreground/90 hover:text-pink-400"><Mail size={18} /> {contact.email}</a>
            {contact.github && <a href={contact.github} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-foreground/90 hover:text-pink-400"><Github size={18} /> GitHub</a>}
            {contact.linkedin && <a href={contact.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-foreground/90 hover:text-pink-400"><Linkedin size={18} /> LinkedIn</a>}
            {contact.twitter && <a href={contact.twitter} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-foreground/90 hover:text-pink-400"><Twitter size={18} /> X / Twitter</a>}
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
