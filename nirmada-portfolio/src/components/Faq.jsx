import Section from "./Section";

const faqs = [
  {
    q: "Who is Nirmada Edirisinghe?",
    a: "Nirmada Edirisinghe is an ISTQB-certified Associate Quality Assurance Engineer at Datalake Creative, based in Kurunegala, Sri Lanka. The work covers manual testing, test automation, API testing and performance testing for web, mobile and backend systems.",
  },
  {
    q: "Which test automation tools does Nirmada use?",
    a: "Playwright with JavaScript for web, Appium with WebdriverIO and Mocha for mobile, Python with pytest and Postman for APIs, and k6 for load testing. Web and mobile suites follow the Page Object Model.",
  },
  {
    q: "What products has Nirmada tested?",
    a: "Four products at Datalake Creative: ReAktu (web and mobile), Wizzie Words (a dyslexia-friendly learning app for Oxford Languages), Channel Direct (backend APIs) and Hachy (project management).",
  },
  {
    q: "What qualifications and certifications does Nirmada have?",
    a: "ISTQB Certified Tester Foundation Level, AWS Educate Introduction to Generative AI, a First Class BSc (Hons) in Computer Science and Software Engineering from the University of Bedfordshire at SLIIT, and a Higher Diploma with Distinction from Cardiff Metropolitan University at ICBT.",
  },
  {
    q: "How does Nirmada use AI in software testing?",
    a: "Nirmada is building an AI QA Testing Agent with Python, Playwright and the Claude API. It turns plain-language requirements into positive and negative test scenarios. The scenario generator is complete, and browser execution is in progress.",
  },
  {
    q: "How can I contact Nirmada Edirisinghe?",
    a: "Email nirmada0504@gmail.com or send a message on LinkedIn.",
  },
];

// Built from the visible answers, so the structured data always matches the page.
const jsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
});

export default function Faq() {
  return (
    <Section id="faq" eyebrow="06. FAQ" title="Frequently asked questions">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <div className="divide-y divide-line rounded-2xl border border-line bg-panel/60 px-6">
        {faqs.map(({ q, a }) => (
          <details key={q} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
              <h3 className="font-semibold text-white">{q}</h3>
              <span aria-hidden="true" className="text-xl text-accent-soft transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="mt-3 max-w-3xl leading-relaxed text-slate-400">{a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
