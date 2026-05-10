import { PortfolioData } from "@/types/portfolio";

export const sections = [
  "home",
  "about",
  "projects",
  "experience",
  "contact",
] as const;

export type SectionId = (typeof sections)[number];

export const fallbackData: PortfolioData = {
  hero: {
    name: "Alex Morgan",
    role: "Full-Stack Developer",
    tagline:
      "I craft immersive digital products with modern architecture, fast performance, and delightful interactions.",
    resumeUrl: "#",
    ctaText: "View Projects",
  },
  about: {
    bio: "I am a product-focused developer with a passion for building scalable apps and elegant interfaces. I enjoy turning ideas into polished digital experiences.",
    skills: ["System Design", "API Development", "UI Engineering", "Performance"],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Sanity", "PostgreSQL"],
  },
  projects: [
    {
      _id: "1",
      title: "Nebula Commerce",
      description: "A premium e-commerce platform with CMS-managed catalog and analytics.",
      techStack: ["Next.js", "Sanity", "Stripe"],
      githubUrl: "https://github.com",
      liveUrl: "https://example.com",
      featured: true,
    },
    {
      _id: "2",
      title: "Pulse Metrics",
      description: "Real-time dashboard with role-based access and interactive visual insights.",
      techStack: ["React", "Node.js", "PostgreSQL"],
      githubUrl: "https://github.com",
      liveUrl: "https://example.com",
    },
  ],
  experiences: [
    {
      _id: "1",
      company: "Quantum Labs",
      role: "Senior Frontend Engineer",
      duration: "2024 - Present",
      description: "Led architecture for mission-critical apps and improved web performance by 40%.",
    },
    {
      _id: "2",
      company: "Nova Systems",
      role: "Full-Stack Developer",
      duration: "2021 - 2024",
      description: "Built reusable platform modules and shipped complex features across teams.",
    },
  ],
  contact: {
    email: "hello@example.dev",
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    twitter: "https://x.com",
  },
};
