import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen flex flex-col justify-center items-center px-6 py-20 bg-black text-white"
    >
      {/* Title */}
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-4xl md:text-5xl font-extrabold text-blue-100 mb-6 drop-shadow-[0_0_10px_#123175]"
      >
        About Me
      </motion.h2>

      {/* Intro */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
        className="text-gray-300 max-w-3xl text-lg md:text-xl leading-relaxed text-center mb-12"
      >
        I’m{" "}
        <span className="text-blue-400 font-semibold">
          Nirmada Edirisinghe
        </span>
        , a passionate{" "}
        <span className="text-blue-400">
          Software Engineer
        </span>{" "}
        and{" "}
        <span className="text-blue-400">
          AI Enthusiast
        </span>{" "}
        with a First-Class BSc (Hons) in Computer Science & Software Engineering. 
        I specialize in building intelligent, user-focused digital experiences 
        powered by{" "}
        <span className="text-blue-400">
          React, Python, Node.js, Flask, and MongoDB
        </span>
        . <br />
        <br />
        I enjoy turning complex problems into elegant, scalable solutions — 
        blending modern web technologies with{" "}
        <span className="text-blue-400">Machine Learning</span>,{" "}
        <span className="text-blue-400">Natural Language Processing (NLP)</span>, 
        and cloud integrations on{" "}
        <span className="text-blue-400">AWS</span> and{" "}
        <span className="text-blue-400">GCP</span>. 
        My projects often explore how AI can enhance creativity, productivity, 
        and human–computer interaction. <br />
        <br />
        I’m driven by curiosity, continuous learning, and a passion for 
        crafting technology that truly makes a difference — combining precision 
        in code with creativity in design.
      </motion.p>
    </section>
  );
}
