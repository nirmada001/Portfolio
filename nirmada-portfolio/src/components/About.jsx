import { motion } from "framer-motion";

export default function About() {
  const skillCategories = [
    {
      category: "Programming Languages",
      skills: ["Python", "Java", "C#", "JavaScript", "PHP", "C++"]
    },
    {
      category: "Frameworks & Libraries",
      skills: ["React", "Node.js", "Express.js", "Flask", "MERN Stack", "ASP.NET", "Spring Boot"]
    },
    {
      category: "Databases",
      skills: ["MongoDB", "MySQL", "SQL Server", "Firebase"]
    },
    {
      category: "AI / ML & Cloud",
      skills: ["PyTorch", "NLP", "OpenAI API", "AWS", "Google Cloud"]
    }
  ];

  return (
    <section id="about" className="min-h-screen flex flex-col justify-center items-center px-6 py-20 bg-black text-white">
      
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
        I’m <span className="text-blue-400 font-semibold">Nirmada Edirisinghe</span>, a First-Class 
        Computer Science & Software Engineering graduate specializing in <span className="text-blue-400">AI</span> 
        and <span className="text-blue-400">Full-Stack Development</span>. I build intelligent, 
        data-driven systems and modern web applications using <span className="text-blue-400">Python, React, Node.js, MongoDB</span>, 
        and cloud technologies. <br /><br />
        My goal is to create scalable solutions combining <span className="text-blue-400">Machine Learning</span>, 
        <span className="text-blue-400"> NLP</span>, and cutting-edge web technologies to solve real-world challenges.
      </motion.p>
    </section>
  );
}
