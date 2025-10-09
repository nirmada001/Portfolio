import { FaHome, FaUser, FaCode, FaProjectDiagram, FaEnvelope } from "react-icons/fa";

export default function Navbar() {
  const handleScroll = (id) => {
    const section = document.getElementById(id);
    if (section) section.scrollIntoView({ behavior: "smooth" });
  };

  const links = [
    { id: "home", icon: <FaHome />, label: "Home" },
    { id: "about", icon: <FaUser />, label: "About" },
    { id: "skills", icon: <FaCode />, label: "Skills" },
    { id: "projects", icon: <FaProjectDiagram />, label: "Projects" },
    { id: "contact", icon: <FaEnvelope />, label: "Contact" },
  ];

  return (
    <nav className="fixed top-3 left-3 z-50 w-fit">
      <div className="flex items-center bg-black/70 backdrop-blur-md border border-blue-500/50 shadow-[0_0_20px_#00bfff80] rounded-r-full px-4 md:px-8 py-2 md:py-3 space-x-4 md:space-x-6">
        {links.map((link) => (
          <button
            key={link.id}
            onClick={() => handleScroll(link.id)}
            className="flex items-center gap-1 md:gap-2 text-gray-300 hover:text-[#DFF6FF] transition-all text-xs md:text-base"
          >
            <span className="text-base md:text-lg text-blue-400">{link.icon}</span>
            {/* Hide labels on small screens */}
            <span className="hidden sm:inline">{link.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}
