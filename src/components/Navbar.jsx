import { Github, Linkedin, Mail } from "lucide-react";

const links = ["Story", "About", "Skills", "Projects", "Journey", "Contact"];

export default function Navbar() {
  return (
    <header className="fixed left-0 right-0 top-0 z-40 px-4 py-4 md:px-8">
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-black/25 px-4 py-3 text-sm text-white/70 backdrop-blur-2xl md:px-6">
        <a href="#hero" className="font-semibold tracking-[0.28em] text-white">
          LM
        </a>
        <div className="hidden items-center gap-6 lg:flex">
          {links.map((link) => (
            <a className="transition hover:text-white" href={`#${link.toLowerCase()}`} key={link}>
              {link}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <a className="icon-link" href="mailto:your.email@example.com" aria-label="Email">
            <Mail size={16} />
          </a>
          <a className="icon-link" href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub">
            <Github size={16} />
          </a>
          <a className="icon-link" href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <Linkedin size={16} />
          </a>
        </div>
      </nav>
    </header>
  );
}
