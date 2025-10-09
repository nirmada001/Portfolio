import { motion } from "framer-motion";
import summarizerImg from "../assets/summarizer.png";
import emotionImg from "../assets/emotion.png";
import taskmasterImg from "../assets/taskmaster.png";
import cuisineImg from "../assets/Signature Cuisine.png";
import { FaArrowRight} from "react-icons/fa";

const projects = [
  {
    title: "Smart AI Document Summarizer",
    desc: "AI-powered app to generate text summaries with tone and length customization.",
    tech: ["Flask", "React", "MongoDB", "OpenAI API"],
    img: summarizerImg,
    link: "https://github.com/nirmada001/AI-Powered-Smart-Document-Summarizer.git",
  },
  {
    title: "Emotion Detection & Writing Improvement",
    desc: "Web app detecting emotions in text and providing writing suggestions using AI.",
    tech: ["Python", "Flask", "Firebase", "DistilBERT", "VADER"],
    img: emotionImg,
    link: "https://github.com/nirmada001/Emotion-Detection-WebApp",
  },
  {
    title: "Task Master - MERN To-Do List with AI Chatbot",
    desc: "Full-stack productivity tool with AI chatbot integration for task assistance.",
    tech: ["MERN Stack", "OpenAI API"],
    img: taskmasterImg,
    link: "https://github.com/nirmada001/Task-Master",
  },
  {
    title: "Signature Cuisine - Restaurant Management System",
    desc: "Web app for managing restaurant operations, including reservations and orders.",
    tech: ["PHP", "HTML", "CSS", "MySQL"],
    img: cuisineImg,
    link: "https://github.com/nirmada001/Signature-Cuisine-Restaurant-Management-System"
  },
];

export default function Projects() {
  return (
    <section id="projects" className="min-h-screen bg-black py-20 px-6 text-white">
      {/* Section Title */}
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-4xl md:text-5xl font-extrabold text-blue-100 mb-12 text-center"
      >
        Projects
      </motion.h2>

      {/* Project Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-7xl mx-10">
        {projects.map((project, i) => (
          <motion.a
            key={i}
            href={project.link}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.2 }}
            whileHover={{ scale: 1.05 }}
            className="rounded-2xl shadow-[0_0_15px_#00bfff60] bg-black/80 overflow-hidden transition-all flex flex-col"
          >
            {/* Project Image */}
            <div className="relative w-full h-56 md:h-50 overflow-hidden">
              <motion.img
                src={project.img}
                alt={project.title}
                className="w-full h-full  transition-transform duration-500"
              />
            </div>

            {/* Project Details */}
            <div className="p-6 flex flex-col flex-grow justify-between">
              <div>
                <h3 className="text-xl font-semibold text-[#DFF6FF] mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-300 mb-3">{project.desc}</p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-2">
                  {project.tech.map((techItem, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 shadow-[0_0_5px_#00bfff] bg-black text-[#DFF6FF] rounded-full text-sm transition-all hover:bg-black hover:shadow-[0_0_10px_#00bfff] hover:border-0"
                    >
                      {techItem}
                    </span>
                  ))}
                </div>
              </div>

              {/* View Project*/}
              <span className="mt-5 inline-block text-center px-4 py-2 bg-black text-[#DFF6FF] border-2 border-[#DFF6FF] rounded-full font-semibold hover:shadow-[0_0_20px_#00bfff] hover:border-0 transition-all">
                View Project <FaArrowRight className="inline" />
              </span>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
