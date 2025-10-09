import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaArrowRight } from "react-icons/fa";
import profileImg from "../assets/image.jpg";

export default function Home() {
  return (
    <div className="min-h-screen flex justify-center items-center bg-black text-white relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#001a33] to-black opacity-90"></div>

      {/* Neon Frame */}
      <div className="mt-15 absolute inset-4 rounded-3xl border-2 border-[#1363DF] shadow-[0_0_25px_#00bfff] pointer-events-none"></div>

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 max-w-6xl w-full px-8 py-10 mt-12 flex flex-col md:flex-row items-center justify-between gap-12"
      >
        {/* Text in left side */}
        <div className="text-center justify-center md:text-left flex-1">
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-4xl md:text-6xl font-extrabold mb-4"
          >
            Hi, I’m <span className="">Nirmada Edirisinghe</span>
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="text-2xl md:text-3xl text-gray-300 mb-6"
          >
            AI & Full-Stack Developer
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="text-gray-400 text-lg leading-relaxed max-w-xl"
          >
            Passionate about creating intelligent, scalable, and data-driven applications.  
            I love blending <span className="text-blue-400">AI</span>,{" "}
            <span className="text-blue-400">machine learning</span>, and modern{" "}
            <span className="text-blue-400">web technologies</span> to solve real-world challenges.  
            <br />
            <span className="text-blue-100 font-semibold">
              Currently seeking internship opportunities to apply my skills and grow as a developer.
            </span>
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="mt-10 flex flex-wrap justify-center md:justify-start gap-4"
          >
            <a
              href="#projects"
              className="px-8 py-3 border-2 border-[#DFF6FF] text-[#DFF6FF] font-semibold rounded-full hover:shadow-[0_0_20px_#00bfff] hover:bg-black hover:text-[#DFF6FF] hover:border-0 transition-all flex items-center gap-2"
            >
              View My Work <FaArrowRight />
            </a>

            <a
              href="#contact"
              className="px-8 py-3 border-2 border-[#DFF6FF] rounded-full text-[#DFF6FF] font-semibold hover:shadow-[0_0_20px_#00bfff] transition-all"
            >
              Contact Me
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="mt-10 flex justify-center md:justify-start space-x-8 text-3xl"
          >
            <a
              href="https://github.com/nirmada001"
              target="_blank"
              rel="noreferrer"
              className="justify-center text-gray-400 hover:text-[#DFF6FF] transition-all"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/nirmada-edirisinghe-4aa640221"
              target="_blank"
              rel="noreferrer"
              className="justify-center text-gray-400 hover:text-[#DFF6FF] transition-all"
            >
              <FaLinkedin />
            </a>
          </motion.div>
        </div>

        {/* RIGHT: Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="flex justify-center flex-1"
        >
          <div className="w-60 h-60 md:w-72 md:h-72 rounded-full overflow-hidden border shadow-[0_0_20px_#00bfff] hover:shadow-[0_0_60px_#00bfff] transition-all duration-500">
            <img
              src={profileImg}
              alt="Nirmada Edirisinghe"
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>
      </motion.div>

      {/* Floating Animated Particles */}
      <div className="absolute top-0 left-0 right-0 w-full h-full overflow-hidden z-0">
        {Array.from({ length: 30 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute w-2 h-2 bg-blue-400 rounded-full opacity-50"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              scale: Math.random() * 1.5,
            }}
            animate={{
              y: [Math.random() * window.innerHeight, -20],
              opacity: [0.5, 0],
            }}
            transition={{
              duration: 6 + Math.random() * 5,
              repeat: Infinity,
              repeatDelay: Math.random() * 2,
            }}
          />
        ))}
      </div>
    </div>
  );
}
