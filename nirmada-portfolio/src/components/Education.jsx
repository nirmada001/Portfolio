import { motion } from "framer-motion";
import { FaGraduationCap, FaCertificate } from "react-icons/fa";
import Section from "./Section";
import { reveal } from "./reveal";

const education = [
  {
    degree: "BSc (Hons) Computer Science and Software Engineering",
    grade: "First Class",
    school: "University of Bedfordshire at SLIIT",
    period: "2024 – 2025",
  },
  {
    degree: "Higher Diploma in Computing and Software Engineering",
    grade: "Distinction",
    school: "Cardiff Metropolitan University at ICBT",
    period: "2022 – 2023",
  },
];

const certifications = ["ISTQB Certified Tester, Foundation Level", "AWS Educate: Introduction to Generative AI"];

export default function Education() {
  return (
    <Section id="education" eyebrow="05. Education" title="Education & certifications">
      <div className="grid gap-5 md:grid-cols-2">
        {education.map((e) => (
          <motion.article key={e.degree} {...reveal} className="rounded-2xl border border-line bg-panel/60 p-6">
            <div className="flex items-start justify-between gap-4">
              <FaGraduationCap className="text-2xl text-accent-soft" />
              <span className="font-mono text-sm text-slate-500">{e.period}</span>
            </div>
            <h3 className="mt-4 font-semibold text-white">{e.degree}</h3>
            <p className="mt-1 text-sm text-slate-400">{e.school}</p>
            <span className="mt-4 inline-block rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-accent-soft">
              {e.grade}
            </span>
          </motion.article>
        ))}
      </div>

      <div className="mt-5 grid gap-5 md:grid-cols-2">
        {certifications.map((c) => (
          <motion.div key={c} {...reveal} className="flex items-center gap-4 rounded-2xl border border-line bg-panel/60 p-5">
            <FaCertificate className="shrink-0 text-2xl text-accent-soft" />
            <span className="font-medium text-slate-200">{c}</span>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
