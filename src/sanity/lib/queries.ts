import { groq } from "next-sanity";

export const heroQuery = groq`*[_type == "hero"][0]{
  name,
  role,
  tagline,
  heroImage,
  resumeUrl,
  ctaText
}`;

export const aboutQuery = groq`*[_type == "about"][0]{
  bio,
  skills,
  technologies,
  profileImage
}`;

export const projectsQuery = groq`*[_type == "project"] | order(_createdAt desc){
  _id,
  title,
  slug,
  description,
  image,
  techStack,
  githubUrl,
  liveUrl,
  featured
}`;

export const experienceQuery = groq`*[_type == "experience"] | order(_createdAt desc){
  _id,
  company,
  role,
  duration,
  description
}`;

export const contactQuery = groq`*[_type == "contact"][0]{
  email,
  github,
  linkedin,
  twitter
}`;
