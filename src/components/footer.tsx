import { Contact } from "@/types/portfolio";

export function Footer({ contact }: { contact: Contact }) {
  return (
    <footer className="border-t border-foreground/15 py-8">
      <div className="mx-auto flex w-[min(95%,1100px)] flex-col items-center justify-between gap-3 text-sm text-foreground/70 md:flex-row">
        <p>© {new Date().getFullYear()} Developer Portfolio. All rights reserved.</p>
        <div className="flex gap-4">
          {contact.github && <a href={contact.github} target="_blank" rel="noreferrer">GitHub</a>}
          {contact.linkedin && <a href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
          {contact.twitter && <a href={contact.twitter} target="_blank" rel="noreferrer">X</a>}
        </div>
      </div>
    </footer>
  );
}
