import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaArrowRight } from "react-icons/fa";
import profileImg from "../assets/profile.webp";

const stats = [
  { value: "ISTQB", label: "Certified Tester" },
  { value: "4", label: "Products tested" },
  { value: "1st Class", label: "BSc (Hons)" },
];

const testRun = ["auth.spec.js", "profile.spec.js", "topics.spec.js", "comments.spec.js"];

export default function Home() {
  return (
    <section id="home" className="relative overflow-hidden px-6 pt-32 pb-24 md:pt-40">
      <div className="bg-grid pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-16 md:grid-cols-[1.2fr_1fr]">
        <motion.div initial={{ y: 30 }} animate={{ y: 0 }} transition={{ duration: 0.7 }}>
          <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-4 py-1.5 text-xs font-medium text-accent-soft">
            <span className="h-2 w-2 animate-pulse rounded-full bg-accent-soft" />
            Associate QA Engineer at Datalake Creative
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-white md:text-6xl">
            Hi, I'm{" "}
            <span className="bg-gradient-to-r from-accent-soft to-accent bg-clip-text text-transparent">
              Nirmada Edirisinghe
            </span>
          </h1>

          <p className="mt-4 text-xl font-medium text-slate-200 md:text-2xl">Quality Assurance Engineer</p>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-400">
            I test web, mobile and backend systems, and automate the checks that matter with{" "}
            <span className="text-accent-soft">Playwright</span>, <span className="text-accent-soft">Appium</span>{" "}
            and <span className="text-accent-soft">Python/pytest</span>. Now exploring AI-assisted testing.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-white shadow-[0_0_30px_-5px] shadow-accent transition hover:bg-blue-500"
            >
              View my work <FaArrowRight />
            </a>
            <a
              href="#contact"
              className="rounded-full border border-line px-6 py-3 font-semibold text-slate-200 transition hover:border-accent-soft hover:text-white"
            >
              Get in touch
            </a>
            <div className="ml-2 flex gap-4 text-2xl text-slate-400">
              <a href="https://github.com/nirmada001" target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-white">
                <FaGithub />
              </a>
              <a
                href="https://www.linkedin.com/in/nirmada-edirisinghe-4aa640221"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="hover:text-white"
              >
                <FaLinkedin />
              </a>
            </div>
          </div>

          <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-line pt-6">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="text-xl font-bold text-white md:text-2xl">{s.value}</dt>
                <dd className="mt-1 text-xs text-slate-500 md:text-sm">{s.label}</dd>
              </div>
            ))}
          </dl>
        </motion.div>

        <motion.div
          initial={{ scale: 0.95 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-accent/40 to-transparent blur-2xl" />
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] border border-line">
            <img
              src={profileImg}
              alt="Nirmada Edirisinghe, Quality Assurance Engineer"
              fetchPriority="high"
              className="h-full w-full object-cover object-top"
            />
          </div>

          {/* Small test-run card: a nod to the Playwright suites in the CV */}
          <div className="absolute -bottom-8 -left-6 w-60 rounded-xl border border-line bg-panel/95 p-4 font-mono text-xs shadow-2xl backdrop-blur md:-left-16">
            <p className="text-slate-500">$ npx playwright test</p>
            {testRun.map((t) => (
              <p key={t} className="mt-1 text-slate-300">
                <span className="text-accent-soft">✓</span> {t}
              </p>
            ))}
            <p className="mt-2 font-semibold text-accent-soft">4 passed</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
