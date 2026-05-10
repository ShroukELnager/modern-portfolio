import type { Image } from "sanity";

export type PortableTextSpan = {
  _key: string;
  _type: "span";
  text: string;
  marks?: string[];
};

export type PortableTextBlock = {
  _key: string;
  _type: "block";
  children?: PortableTextSpan[];
};

export type HeroDocument = {
  name: string;
  role: string;
  tagline: string;
  heroImage?: Image;
  resumeUrl?: string;
  ctaText?: string;
};

export type AboutDocument = {
  bio: string | PortableTextBlock[];
  skills: string[];
  technologies: string[];
  profileImage?: Image;
};

export type ProjectDocument = {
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

export type ExperienceDocument = {
  _id: string;
  company: string;
  role: string;
  duration: string;
  description: string;
};

export type ContactDocument = {
  email: string;
  github?: string;
  linkedin?: string;
  twitter?: string;
};
