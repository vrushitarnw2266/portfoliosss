import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Typewriter from "typewriter-effect";
import {
  ChevronRight,
  Github,
  Linkedin,
  Twitter,
  Code2,
  Database,
  Layers,
} from "lucide-react";

import { stats } from "../data/portfolioData";

const Home = () => {

  const coreCompetencies = [
    {
      icon: Code2,
      title: "Frontend Development",
      text: "Building responsive, high-performance interfaces using React, modern JavaScript, and scalable UI architecture."
    },
    {
      icon: Database,
      title: "Backend Development",
      text: "Designing robust APIs and server-side systems using Node.js with reliable database structures."
    },
    {
      icon: Layers,
      title: "Full Stack Solutions",
      text: "Connecting frontend and backend with efficient APIs and scalable application architecture."
    },
  ];


  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };


  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 15 }
    }
  };


  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] relative overflow-hidden selection:bg-blue-500/30 transition-colors duration-300">

      {/* Background */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden text-[var(--text-primary)]">

        <div className="absolute top-[-10%] left-[-10%] w-[70%] h-[70%] bg-blue-600/10 rounded-full blur-[160px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[70%] h-[70%] bg-indigo-600/10 rounded-full blur-[160px] animate-pulse"></div>

        <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border-color)_1px,transparent_1px),linear-gradient(to_bottom,var(--border-color)_1px,transparent_1px)] bg-[size:40px_40px]"></div>

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,var(--bg-primary)_80%)]"></div>
      </div>


      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 container mx-auto px-6 pt-32 pb-24 flex flex-col items-center text-center"
      >

        {/* Available Badge */}
        <motion.div variants={itemVariants} className="mb-8">

          <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/5 border border-blue-500/20">

            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>

            <span className="text-xs font-bold tracking-[0.15em] uppercase text-blue-300">
              Available for opportunities
            </span>

          </div>

        </motion.div>


        {/* Hero Section */}
        <motion.div variants={itemVariants} className="space-y-6 mb-10">

          <p className="text-sm uppercase tracking-[0.35em] text-blue-400 font-semibold">
            Hello, I'm
          </p>

          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-[var(--text-primary)]">
            Vrushita Panchal
          </h1>

          <h2 className="text-2xl md:text-4xl font-semibold bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
            Full Stack Developer
          </h2>

        </motion.div>



        {/* Typewriter */}
        <motion.div
          variants={itemVariants}
          className="text-lg md:text-2xl text-[var(--text-secondary)] mb-10"
        >
          <Typewriter
            options={{
              strings: [
                "React Developer",
                "Node.js Developer",
                "Modern Web Applications",
                "Scalable Software Solutions"
              ],
              autoStart: true,
              loop: true,
            }}
          />
        </motion.div>


        {/* Description */}
        <motion.p
          variants={itemVariants}
          className="max-w-2xl mx-auto text-[var(--text-secondary)] text-lg mb-16"
        >
          I build modern, scalable, and high-performance web applications.
          My focus is creating reliable digital products using modern
          technologies and clean architecture.
        </motion.p>


        {/* Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col md:flex-row gap-6 mb-32"
        >

          <Link
            to="/work"
            className="group px-10 py-4 bg-[var(--text-primary)] text-[var(--bg-primary)] rounded-xl font-bold text-sm uppercase tracking-widest hover:-translate-y-1 transition-all flex items-center gap-2"
          >
            View Projects
            <ChevronRight size={18} />
          </Link>


          <Link
            to="/contact"
            className="px-10 py-4 border border-[var(--border-color)] rounded-xl font-bold text-sm uppercase tracking-widest hover:bg-white/10 transition-all text-[var(--text-primary)]"
          >
            Contact Me
          </Link>

        </motion.div>



        {/* Skills */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full mb-32"
        >

          {coreCompetencies.map((item, index) => (

            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              className="p-8 rounded-3xl bg-[var(--bg-secondary)]/[0.5] border border-[var(--border-color)] text-left backdrop-blur-sm"
            >

              <div className="mb-6 text-blue-400">
                <item.icon size={30} />
              </div>

              <h3 className="text-xl font-bold mb-3">
                {item.title}
              </h3>

              <p className="text-slate-400">
                {item.text}
              </p>

            </motion.div>

          ))}

        </motion.div>



        {/* Stats */}
        <motion.div
          variants={itemVariants}
          className="w-full max-w-5xl p-12 rounded-3xl bg-[var(--bg-secondary)] border border-[var(--border-color)] mb-32 grid grid-cols-2 md:grid-cols-4 gap-10"
        >

          {[
            { label: "Projects Built", value: stats.projectsCompleted },
            { label: "Years Experience", value: stats.yearsExperience },
            { label: "Clients", value: stats.clientsSatisfied },
            { label: "Technologies", value: stats.openSourceContributions }
          ].map((stat, idx) => (

            <div key={idx}>

              <p className="text-4xl font-bold text-[var(--text-primary)]">
                {stat.value}
              </p>

              <p className="text-[var(--text-secondary)] text-sm uppercase tracking-wider">
                {stat.label}
              </p>

            </div>

          ))}

        </motion.div>



        {/* Social Links */}
        <motion.div
          variants={itemVariants}
          className="flex gap-10"
        >

          <a
            href="https://github.com/vrushitarnw22"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-full hover:bg-blue-500/20 transition text-[var(--text-primary)]"
          >
            <Github size={22} />
          </a>

          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-full hover:bg-blue-500/20 transition text-[var(--text-primary)]"
          >
            <Linkedin size={22} />
          </a>

          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-full hover:bg-blue-500/20 transition text-[var(--text-primary)]"
          >
            <Twitter size={22} />
          </a>

        </motion.div>

      </motion.div>

    </div>
  );
};

export default Home;