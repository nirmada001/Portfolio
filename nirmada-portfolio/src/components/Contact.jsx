import { motion } from "framer-motion";
import { FaEnvelope, FaLinkedin, FaGithub } from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contact" className="min-h-screen flex flex-col justify-center items-center px-6 py-20 bg-black text-white">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-4xl md:text-5xl font-extrabold text-blue-100 mb-12"
      >
        Contact Me
      </motion.h2>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
        className="max-w-2xl w-full flex flex-col gap-6"
      >
        {/* Email */}
        <a href="mailto:nirmada0504@gmail.com" className="flex items-center gap-4 px-6 py-3 bg-black text-[#DFF6FF] border-2 border-[#DFF6FF] rounded-full transition-all shadow-[0_0_10px_#00bfff] hover:shadow-[0_0_20px_#00bfff] hover:border-0">
          <FaEnvelope /> nirmada0504@gmail.com
        </a>

        {/* LinkedIn */}
        <a href="https://www.linkedin.com/in/nirmada-edirisinghe-4aa640221" target="_blank" rel="noreferrer"
           className="flex items-center gap-4 px-6 py-3 bg-black text-[#DFF6FF] border-2 border-[#DFF6FF] rounded-full transition-all shadow-[0_0_10px_#00bfff] hover:shadow-[0_0_20px_#00bfff] hover:border-0">
          <FaLinkedin /> LinkedIn Profile
        </a>

        {/* GitHub */}
        <a href="https://github.com/nirmada001" target="_blank" rel="noreferrer"
           className="flex items-center gap-4 px-6 py-3 bg-black text-[#DFF6FF] border-2 border-[#DFF6FF] rounded-full transition-all shadow-[0_0_10px_#00bfff] hover:shadow-[0_0_20px_#00bfff] hover:border-0">
          <FaGithub /> GitHub Profile
        </a>
      </motion.div>
    </section>
  );
}

