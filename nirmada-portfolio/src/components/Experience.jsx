import { motion } from "framer-motion";
import Section from "./Section";
import { reveal } from "./reveal";

const roles = [
  {
    title: "Associate Quality Assurance Engineer",
    company: "Datalake Creative",
    period: "Aug 2026 – Present",
    points: [
      "Design, develop and maintain Playwright tests for key ReAktu web workflows (authentication, profile, topic creation, comments) using the Page Object Model.",
      "Maintain and extend Appium, WebdriverIO and Mocha mobile automation for ReAktu, expanding regression coverage of critical user flows.",
      "Develop Appium (JavaScript) automation for core flows of Wizzie Words, a dyslexia-friendly learning app for Oxford Languages.",
      "Build Python/pytest backend API tests for Channel Direct, with fixtures that create a dedicated test database per run and remove it afterwards.",
      "Join requirement reviews and backlog refinement; design test cases across web, mobile and admin apps for four products.",
      "Investigate failing backend workflows, document defects with reproduction steps and verify fixes with developers.",
      "Run functional and regression testing for Hachy, and support release validation across products.",
    ],
  },
  {
    title: "Software Engineering Intern (QA Focused)",
    company: "Datalake Creative",
    period: "Feb 2026 – Aug 2026",
    points: [
      "Developed Appium, WebdriverIO and Mocha mobile automation for key ReAktu workflows using the Page Object Model.",
      "Ran k6 load tests with up to 50 virtual users on authenticated API endpoints and reported response-time and error-rate findings.",
      "Validated REST APIs with Postman and pytest; ran functional, integration, regression, smoke and exploratory testing on web and mobile.",
      "Designed and ran test cases for Wizzie Words learning workflows and accessibility features across multiple releases.",
      "Reported defects, verified fixes and supported release verification within Agile/Scrum sprints.",
    ],
  },
];

export default function Experience() {
  return (
    <Section id="experience" eyebrow="02. Experience" title="QA work experience">
      <ol className="relative space-y-12 border-l border-line pl-8">
        {roles.map((role) => (
          <motion.li key={role.title} {...reveal} className="relative">
            <span className="absolute -left-[38px] top-1.5 h-3 w-3 rounded-full bg-accent ring-4 ring-accent/20" />
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-xl font-semibold text-white">
                {role.title} <span className="text-accent-soft">@ {role.company}</span>
              </h3>
              <span className="font-mono text-sm text-slate-500">{role.period}</span>
            </div>
            <ul className="mt-4 space-y-2.5">
              {role.points.map((p) => (
                <li key={p} className="flex gap-3 text-slate-400">
                  <span className="mt-2.5 h-1 w-3 shrink-0 rounded bg-accent-soft/70" />
                  {p}
                </li>
              ))}
            </ul>
          </motion.li>
        ))}
      </ol>
    </Section>
  );
}
