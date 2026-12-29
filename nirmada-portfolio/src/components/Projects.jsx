import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
import Section from "./Section";
import { reveal } from "./reveal";

const agentFlow = ["Requirement", "Test scenarios", "Playwright run", "Pass / fail + evidence"];

const workProducts = [
  {
    name: "ReAktu",
    type: "Web & mobile app",
    desc: "Playwright suites for authentication, profile, topic and comment flows, plus Appium/WebdriverIO/Mocha mobile regression.",
    tech: ["Playwright", "Appium", "WebdriverIO", "Mocha", "POM"],
  },
  {
    name: "Wizzie Words",
    type: "Learning app · Oxford Languages",
    desc: "Appium automation and manual test cases for a dyslexia-friendly learning app, including accessibility features.",
    tech: ["Appium", "JavaScript", "Accessibility"],
  },
  {
    name: "Channel Direct",
    type: "Backend APIs",
    desc: "pytest API tests whose fixtures create a fresh test database per run and drop it afterwards, so tests stay isolated.",
    tech: ["Python", "pytest", "SQL"],
  },
  {
    name: "Hachy",
    type: "Project management app",
    desc: "Functional and regression testing, plus release validation.",
    tech: ["Functional", "Regression"],
  },
];

function Tags({ items }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((t) => (
        <span key={t} className="rounded-md bg-accent/10 px-2 py-1 font-mono text-xs text-accent-soft">
          {t}
        </span>
      ))}
    </div>
  );
}

function SubHeading({ children }) {
  return <h3 className="mb-6 mt-16 text-sm font-semibold uppercase tracking-widest text-slate-500">{children}</h3>;
}

export default function Projects() {
  return (
    <Section id="projects" eyebrow="04. Projects" title="QA projects & products I test">
      {/* Featured personal project */}
      <motion.article
        {...reveal}
        className="relative overflow-hidden rounded-3xl border border-accent/40 bg-gradient-to-br from-accent/15 via-panel to-ink p-8 md:p-10"
      >
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />
        <div className="relative">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white">Featured</span>
            <span className="rounded-full border border-accent-soft/40 px-3 py-1 text-xs text-accent-soft">In progress</span>
          </div>
          <h3 className="mt-4 text-2xl font-bold text-white md:text-3xl">AI QA Testing Agent</h3>
          <p className="mt-3 max-w-3xl text-slate-400">
            A personal project that turns plain-language requirements into positive and negative test scenarios, runs
            them with Playwright, and returns a pass/fail verdict with evidence. Built with Claude Code and Pydantic
            schemas. The scenario generator is complete and unit-tested with a mocked LLM; browser execution is in
            progress.
          </p>

          <ol className="mt-8 flex flex-wrap items-center gap-3 font-mono text-sm">
            {agentFlow.map((step, i) => (
              <li key={step} className="flex items-center gap-3">
                <span className="rounded-lg border border-line bg-ink/80 px-3 py-2 text-slate-200">{step}</span>
                {i < agentFlow.length - 1 && <FaArrowRight className="text-accent-soft" />}
              </li>
            ))}
          </ol>

          <div className="mt-8">
            <Tags items={["Python", "Playwright", "Claude API", "Pydantic"]} />
          </div>
        </div>
      </motion.article>

      <SubHeading>Products I test at Datalake Creative</SubHeading>
      <div className="grid gap-5 md:grid-cols-2">
        {workProducts.map((p) => (
          <motion.article key={p.name} {...reveal} className="rounded-2xl border border-line bg-panel/60 p-6 transition hover:border-accent/60">
            <p className="font-mono text-xs text-slate-500">{p.type}</p>
            <h4 className="mt-1 text-lg font-semibold text-white">{p.name}</h4>
            <p className="mb-4 mt-2 text-sm leading-relaxed text-slate-400">{p.desc}</p>
            <Tags items={p.tech} />
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
