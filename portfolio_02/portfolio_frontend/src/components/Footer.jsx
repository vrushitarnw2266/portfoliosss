import { Github, Linkedin } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[var(--bg-secondary)] text-[var(--text-secondary)] py-6 border-t border-[var(--border-color)] transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4">
        {/* Left - Copyright */}
        <p className="text-sm">
          © {new Date().getFullYear()}{" "}
          <span className="text-blue-400 font-medium font-bold">Vrushita Panchal</span> — All Rights Reserved.
        </p>

        {/* Right - Social Links */}
        <div className="flex items-center gap-6">
          <a
            href="https://github.com/vrushitarnw2266"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-400 transition-all"
          >
            <Github size={20} />
          </a>
          <a
            href="https://www.linkedin.com/in/vrushita-panchal-ab831733a/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-400 transition-all"
          >
            <Linkedin size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
