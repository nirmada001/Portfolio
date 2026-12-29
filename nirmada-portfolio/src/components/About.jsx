import { motion } from "framer-motion";
import Section from "./Section";
import { reveal } from "./reveal";

const facts = [
  ["Role", "Associate QA Engineer"],
  ["Company", "Datalake Creative"],
  ["Location", "Kurunegala, Sri Lanka"],
  ["Degree", "BSc (Hons) CS & SE, First Class"],
  ["Certification", "ISTQB Foundation Level"],
];

export default function About() {
  return (
    <Section id="about" eyebrow="01. About" title="About Nirmada Edirisinghe">
      <div className="grid gap-12 md:grid-cols-[1.4fr_1fr]">
        <motion.div {...reveal} className="space-y-5 text-lg leading-relaxed text-slate-400">
          <p>
            I'm an <span className="text-white">ISTQB-certified QA engineer</span> with experience across functional,
            integration, API, end-to-end, regression and performance testing of web, mobile and backend systems.
          </p>
          <p>
            I build and maintain automated test suites with <span className="text-accent-soft">Playwright</span>,{" "}
            <span className="text-accent-soft">Appium</span> and <span className="text-accent-soft">Python/pytest</span>,
            including database-backed API tests that set up and clean up their own test data.
          </p>
          <p>
            I'm also applying AI to testing: I'm building an <span className="text-white">AI QA agent</span> that
            turns plain-language requirements into test scenarios and browser tests.
          </p>
        </motion.div>

        <motion.dl {...reveal} className="divide-y divide-line rounded-2xl border border-line bg-panel/60 p-6">
          {facts.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-4 py-3 text-sm first:pt-0 last:pb-0">
              <dt className="text-slate-500">{k}</dt>
              <dd className="text-right font-medium text-slate-200">{v}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </Section>
  );
}
