import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

const links = ["about", "experience", "skills", "projects", "education", "contact"];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/60 bg-ink/70 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#home" className="text-lg font-extrabold tracking-tight text-white">
          N<span className="text-accent-soft">E</span>
          <span className="text-accent">.</span>
        </a>

        <ul className="hidden gap-8 text-sm md:flex">
          {links.map((link) => (
            <li key={link}>
              <a href={`#${link}`} className="capitalize text-slate-400 transition-colors hover:text-white">
                {link}
              </a>
            </li>
          ))}
        </ul>

        <button
          className="text-xl text-slate-300 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </nav>

      {open && (
        <ul className="space-y-1 border-t border-line/60 px-6 py-4 md:hidden">
          {links.map((link) => (
            <li key={link}>
              <a
                href={`#${link}`}
                onClick={() => setOpen(false)}
                className="block py-2 capitalize text-slate-300 hover:text-white"
              >
                {link}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
