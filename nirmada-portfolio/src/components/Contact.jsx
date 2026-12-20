import { motion } from "framer-motion";
import { FaEnvelope, FaLinkedin, FaGithub } from "react-icons/fa";
import Section from "./Section";
import { reveal } from "./reveal";

const links = [
  { icon: FaLinkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/nirmada-edirisinghe-4aa640221" },
  { icon: FaGithub, label: "GitHub", href: "https://github.com/nirmada001" },
];

export default function Contact() {
  return (
    <Section id="contact" eyebrow="06. Contact" title="Let's work together">
      <motion.div
        {...reveal}
        className="relative overflow-hidden rounded-3xl border border-line bg-panel/60 p-8 text-center md:p-14"
      >
        <div className="pointer-events-none absolute left-1/2 top-0 h-48 w-96 -translate-x-1/2 rounded-full bg-accent/20 blur-3xl" />
        <p className="relative mx-auto max-w-xl text-lg text-slate-400">
          Have a QA role, a testing challenge or a question about my work? My inbox is open.
        </p>
        <a
          href="mailto:nirmada0504@gmail.com"
          className="relative mt-8 inline-flex items-center gap-3 rounded-full bg-accent px-8 py-4 font-semibold text-white shadow-[0_0_40px_-5px] shadow-accent transition hover:bg-blue-500"
        >
          <FaEnvelope /> nirmada0504@gmail.com
        </a>
        <div className="relative mt-8 flex justify-center gap-4">
          {links.map(({ icon: Icon, label, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-slate-300 transition hover:border-accent-soft hover:text-white"
            >
              <Icon /> {label}
            </a>
          ))}
        </div>
      </motion.div>
    </Section>
  );
}
