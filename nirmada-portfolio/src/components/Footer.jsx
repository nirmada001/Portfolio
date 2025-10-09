import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-blue-500/50 shadow-[0_0_20px_#00bfff30] py-10 px-6 text-white">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">

        {/* Logo / Name */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-2xl font-extrabold text-blue-100"
        >
          Nirmada Edirisinghe
        </motion.div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="flex gap-6"
        >
          <a href="#home" className="text-[#DFF6FF] hover:shadow-[0_0_20px_#00bfff] rounded-full px-4 py-2 transition-all">Home</a>
          <a href="#about" className="text-[#DFF6FF] hover:shadow-[0_0_20px_#00bfff] rounded-full px-4 py-2 transition-all">About</a>
          <a href="#projects" className="text-[#DFF6FF] hover:shadow-[0_0_20px_#00bfff] rounded-full px-4 py-2 transition-all">Projects</a>
          <a href="#contact" className="text-[#DFF6FF] hover:shadow-[0_0_20px_#00bfff] rounded-full px-4 py-2 transition-all">Contact</a>
        </motion.div>

        {/* Social Icons */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="flex gap-4 text-2xl"
        >
          <a href="mailto:nirmada0504@gmail.com" className="text-[#DFF6FF] hover:text-[#00bfff] transition-all"><FaEnvelope /></a>
          <a href="https://github.com/nirmada001" target="_blank" rel="noreferrer" className="text-[#DFF6FF] hover:text-[#00bfff] transition-all"><FaGithub /></a>
          <a href="https://www.linkedin.com/in/nirmada-edirisinghe-4aa640221" target="_blank" rel="noreferrer" className="text-[#DFF6FF] hover:text-[#00bfff] transition-all"><FaLinkedin /></a>
        </motion.div>
      </div>

      {/* Copyright */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.6 }}
        className="mt-8 text-[#DFF6FF] text-center text-sm"
      >
        &copy; {new Date().getFullYear()} Nirmada Edirisinghe. All rights reserved.
      </motion.p>
    </footer>
  );
}
