import { motion } from "framer-motion";

// Shared wrapper so every section has the same spacing and heading style.
export default function Section({ id, eyebrow, title, children }) {
  return (
    <section id={id} className="border-t border-line/60 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="font-mono text-sm text-accent-soft">{eyebrow}</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white md:text-4xl">{title}</h2>
        </motion.div>
        {children}
      </div>
    </section>
  );
}

