import { fallbackData } from "@/lib/constants";
import {
  aboutQuery,
  contactQuery,
  experienceQuery,
  heroQuery,
  projectsQuery,
} from "@/sanity/lib/queries";
import { sanityFetch } from "@/sanity/lib/client";
import { About, Contact, Experience, Hero, PortfolioData, Project } from "@/types/portfolio";

function normalizeHero(hero: Hero | null): Hero {
  return {
    ...fallbackData.hero,
    ...(hero ?? {}),
  };
}

function normalizeAbout(about: About | null): About {
  return {
    ...fallbackData.about,
    ...(about ?? {}),
    skills: Array.isArray(about?.skills) ? about.skills : fallbackData.about.skills,
    technologies: Array.isArray(about?.technologies)
      ? about.technologies
      : fallbackData.about.technologies,
  };
}

function normalizeProjects(projects: Project[] | null): Project[] {
  if (!Array.isArray(projects) || projects.length === 0) return fallbackData.projects;

  return projects.map((project, index) => ({
    ...fallbackData.projects[Math.min(index, fallbackData.projects.length - 1)],
    ...project,
    techStack: Array.isArray(project.techStack) ? project.techStack : [],
  }));
}

function normalizeExperiences(experiences: Experience[] | null): Experience[] {
  if (!Array.isArray(experiences) || experiences.length === 0) return fallbackData.experiences;
  return experiences.map((item) => ({
    _id: item._id,
    company: item.company ?? "",
    role: item.role ?? "",
    duration: item.duration ?? "",
    description: item.description ?? "",
  }));
}

function normalizeContact(contact: Contact | null): Contact {
  return {
    ...fallbackData.contact,
    ...(contact ?? {}),
  };
}

export async function getPortfolioData(): Promise<PortfolioData> {
  try {
    const [hero, about, projects, experiences, contact] = await Promise.all([
      sanityFetch<Hero | null>({ query: heroQuery, tags: ["hero"] }),
      sanityFetch<About | null>({ query: aboutQuery, tags: ["about"] }),
      sanityFetch<Project[] | null>({ query: projectsQuery, tags: ["projects"] }),
      sanityFetch<Experience[] | null>({ query: experienceQuery, tags: ["experience"] }),
      sanityFetch<Contact | null>({ query: contactQuery, tags: ["contact"] }),
    ]);

    return {
      hero: normalizeHero(hero),
      about: normalizeAbout(about),
      projects: normalizeProjects(projects),
      experiences: normalizeExperiences(experiences),
      contact: normalizeContact(contact),
    };
  } catch {
    return fallbackData;
  }
}
