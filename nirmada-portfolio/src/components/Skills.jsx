import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Skills() {
  const categories = {
    Languages: ["Python", "Java", "C#", "C++", "JavaScript", "PHP"],
    Frameworks: ["React", "Node.js", "Express.js", "Flask", "ASP.NET", "Spring Boot"],
    Databases: ["MongoDB", "MySQL", "SQL Server", "Firebase"],
    ML: ["PyTorch", "TensorFlow", "NLP", "OpenAI API"],
    Other: ["AWS", "Google Cloud", "Git","Postman", "VS Code"],
  };

  const [activeCategory, setActiveCategory] = useState("Languages");

  return (
    <section
      id="skills"
      className="relative min-h-screen flex flex-col items-center justify-center bg-black text-white py-10 px-6 overflow-hidden"
    >
      {/* Animated background bubbles */}
      <div className="absolute top-0 left-0 w-full h-full z-0 overflow-hidden">
        {Array.from({ length: 25 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute w-2 h-2 bg-blue-400 rounded-full opacity-30"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              scale: Math.random() * 1.5,
            }}
            animate={{
              y: [Math.random() * window.innerHeight, -20],
              opacity: [0.4, 0],
            }}
            transition={{
              duration: 6 + Math.random() * 5,
              repeat: Infinity,
              repeatDelay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Section content (above bubbles) */}
      <div className="relative z-10 flex flex-col items-center w-full">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-5xl font-extrabold text-blue-100 mb-8"
        >
          Technical Skills
        </motion.h2>

        {/* Category Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-4 mb-10"
        >
          {Object.keys(categories).map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-full text-sm md:text-base font-semibold transition-all ${
                activeCategory === category
                  ? "bg-black text-[#DFF6FF] shadow-[0_0_20px_#00bfff]"
                  : "text-[#DFF6FF] hover:shadow-[0_0_20px_#00bfff] border-2 border-[#DFF6FF]"
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Skills Container */}
        <div className="w-full max-w-5xl bg-black/60 border border-blue-500 rounded-2xl shadow-[0_0_25px_#00bfff] p-8 backdrop-blur-md">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 justify-items-center"
            >
              {categories[activeCategory].map((skill, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.1 }}
                  className="px-5 py-3 rounded-full font-medium text-sm md:text-base text-[#DFF6FF] hover:shadow-[0_0_20px_#00bfff] border-2 border-[#DFF6FF]  transition-all"
                >
                  {skill}
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
