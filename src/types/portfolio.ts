import type { Image } from "sanity";
import type { PortableTextBlock } from "@/sanity/types";

export type Hero = {
  name: string;
  role: string;
  tagline: string;
  heroImage?: Image;
  resumeUrl?: string;
  ctaText?: string;
};

export type About = {
  bio: string | PortableTextBlock[];
  skills: string[];
  technologies: string[];
  profileImage?: Image;
};

export type Project = {
  _id: string;
  title: string;
  slug?: { current: string };
  description: string;
  image?: Image;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
};

export type Experience = {
  _id: string;
  company: string;
  role: string;
  duration: string;
  description: string;
};

export type Contact = {
  email: string;
  github?: string;
  linkedin?: string;
  twitter?: string;
};

export type PortfolioData = {
  hero: Hero;
  about: About;
  projects: Project[];
  experiences: Experience[];
  contact: Contact;
};
