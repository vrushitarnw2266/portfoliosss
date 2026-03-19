import { Link, NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const Navbar = () => {
  const { isDarkMode, toggleTheme } = useTheme();
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Skills", path: "/skills" },
    { name: "Work", path: "/work" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="fixed top-0 w-full bg-[var(--bg-primary)]/90 backdrop-blur-lg border-b border-[var(--border-color)] shadow-lg z-50">

      <div className="max-w-9xl mx-auto flex justify-between items-center h-14 px-4 sm:px-6 lg:px-8">

        {/* Logo Animation */}
        <motion.div
          whileHover={{
            y: -5,
            rotate: 2,
            scale: 1.05
          }}
          transition={{ duration: 0.6 }}
        >
          <Link
            to="/"
            className="text-3xl font-bold text-blue-400 hover:text-blue-500 transition-colors"
          >
            VP
          </Link>
        </motion.div>

        {/* Nav Links */}
        <div className="flex gap-8">

          {navLinks.map((link, index) => (
            <motion.div
              key={link.name}
              whileHover={{
                y: -5,
                rotate: 2,
                scale: 1.05,
              }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="relative"
            >

              <NavLink
                to={link.path}
                className={({ isActive }) =>
                  `text-[var(--text-secondary)] hover:text-blue-400 transition-all duration-300 font-medium ${isActive ? "text-blue-400" : ""
                  }`
                }
              >
                {link.name}
              </NavLink>

              {/* Animated underline */}
              <motion.span
                className="absolute left-0 -bottom-1 h-[2px] w-0 bg-blue-400"
                whileHover={{ width: "100%" }}
                transition={{ duration: 0.3 }}
              />

            </motion.div>
          ))}

          {/* Theme Toggle Button */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={toggleTheme}
            className="p-2 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-color)] text-blue-400 hover:bg-blue-400/10 transition-all shadow-sm group"
            aria-label="Toggle Theme"
          >
            {isDarkMode ? <Sun size={20} className="group-hover:rotate-45 transition-transform" /> : <Moon size={20} className="group-hover:-rotate-12 transition-transform" />}
          </motion.button>

        </div>
      </div>

    </nav>
  );
};

export default Navbar;