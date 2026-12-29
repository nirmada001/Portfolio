import { motion } from "framer-motion";
import { FaRobot, FaServer, FaClipboardCheck, FaTachometerAlt, FaDatabase, FaBrain, FaCode, FaTools } from "react-icons/fa";
import Section from "./Section";
import { reveal } from "./reveal";

const groups = [
  { icon: FaRobot, name: "Test Automation", items: ["Playwright (JS)", "Appium", "WebdriverIO", "Mocha", "Page Object Model"] },
  { icon: FaServer, name: "API & Backend", items: ["Python", "pytest (fixtures)", "Postman", "REST APIs"] },
  {
    icon: FaClipboardCheck,
    name: "Testing Practice",
    items: ["Functional", "Integration", "End-to-end", "Regression", "Smoke", "Exploratory", "Accessibility", "Test case design", "Defect tracking", "Release validation"],
  },
  { icon: FaTachometerAlt, name: "Performance", items: ["k6 load testing", "Response-time analysis", "Error-rate analysis"] },
  { icon: FaDatabase, name: "Databases & Test Data", items: ["SQL", "MySQL", "MS SQL Server", "MongoDB", "Firebase", "Test DB setup & teardown"] },
  { icon: FaBrain, name: "AI-Assisted Testing", items: ["Claude API", "Claude Code", "LLM-generated scenarios", "Pydantic"] },
  { icon: FaCode, name: "Languages", items: ["JavaScript", "Python", "SQL", "Java"] },
  { icon: FaTools, name: "Tools & Process", items: ["Git", "GitHub", "Agile/Scrum", "SDLC/STLC", "CI/CD fundamentals"] },
];

export default function Skills() {
  return (
    <Section id="skills" eyebrow="03. Skills" title="Software testing skills & tools">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {groups.map(({ icon: Icon, name, items }) => (
          <motion.div
            key={name}
            {...reveal}
            className="group rounded-2xl border border-line bg-panel/60 p-6 transition hover:-translate-y-1 hover:border-accent/60"
          >
            <div className="mb-4 inline-flex rounded-xl bg-accent/10 p-3 text-xl text-accent-soft transition group-hover:bg-accent group-hover:text-white">
              <Icon />
            </div>
            <h3 className="mb-3 font-semibold text-white">{name}</h3>
            <div className="flex flex-wrap gap-2">
              {items.map((item) => (
                <span key={item} className="rounded-md border border-line bg-ink px-2 py-1 text-xs text-slate-300">
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
