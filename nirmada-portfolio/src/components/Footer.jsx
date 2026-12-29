import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="border-t border-line/60 px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-slate-500 md:flex-row">
        <p suppressHydrationWarning>&copy; {new Date().getFullYear()} Nirmada Edirisinghe</p>
        <div className="flex gap-5 text-lg">
          <a href="mailto:nirmada0504@gmail.com" aria-label="Email" className="hover:text-accent-soft">
            <FaEnvelope />
          </a>
          <a href="https://github.com/nirmada001" target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-accent-soft">
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/nirmada-edirisinghe-4aa640221"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="hover:text-accent-soft"
          >
            <FaLinkedin />
          </a>
        </div>
      </div>
    </footer>
  );
}
