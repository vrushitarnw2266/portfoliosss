import { motion } from "framer-motion";
import { Github, ExternalLink, Zap, Code, ChevronRight } from "lucide-react";
import { projects } from "../data/portfolioData";

const Work = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 12 },
    },
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] relative overflow-hidden transition-colors duration-300"
    >
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 rounded-full blur-[120px]"></div>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 container mx-auto px-6 py-24 md:py-32"
      >
        {/* Header */}
        <motion.div
          variants={itemVariants}
          className="max-w-4xl mx-auto text-center mb-20"
        >
          <span className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm tracking-wider uppercase text-blue-300 font-medium backdrop-blur-sm inline-block mb-6">
            Portfolio Showcase
          </span>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[var(--text-primary)] to-[var(--text-secondary)]">
              Featured Projects
            </span>
          </h1>
          <p className="text-[var(--text-secondary)] text-lg leading-relaxed max-w-2xl mx-auto">
            A collection of full-stack projects showcasing my expertise in modern web development,
            from responsive UIs to scalable backends.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto mb-20">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              className="group relative rounded-2xl overflow-hidden bg-[var(--bg-secondary)] border border-[var(--border-color)] backdrop-blur-md hover:border-blue-500/30 transition-all duration-300 shadow-xl"
            >
              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-purple-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"></div>

              {/* Project Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                <div className="absolute top-4 right-4">
                  <span className={`px-3 py-1 text-xs font-semibold rounded-full backdrop-blur-md ${project.status === 'Completed'
                    ? 'bg-green-500/20 text-green-300 border border-green-500/30'
                    : 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                    }`}>
                    {project.status}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="relative p-8 z-10">
                <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-3 group-hover:text-blue-300 transition-colors">
                  {project.title}
                </h2>

                <p className="text-[var(--text-secondary)] mb-6 leading-relaxed text-sm">
                  {project.description}
                </p>

                {/* Features list */}
                <div className="mb-6">
                  <p className="text-[var(--text-secondary)] text-xs font-semibold mb-3 uppercase tracking-wide">Key Features</p>
                  <ul className="grid grid-cols-2 gap-2">
                    {project.features.slice(0, 4).map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-[var(--text-secondary)] text-xs">
                        <Zap size={12} className="text-blue-400" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.slice(0, 5).map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-xs rounded-full bg-blue-500/10 text-blue-300 border border-blue-500/20 font-medium hover:bg-blue-500/20 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.tech.length > 5 && (
                    <span className="px-3 py-1 text-xs rounded-full bg-[var(--bg-primary)] text-[var(--text-secondary)] border border-[var(--border-color)]">
                      +{project.tech.length - 5} more
                    </span>
                  )}
                </div>

                {/* Links */}
                <div className="flex gap-3 pt-6 border-t border-[var(--border-color)]">
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 rounded-lg transition-all duration-300 text-sm font-semibold group/btn"
                  >
                    <ExternalLink size={16} />
                    <span>Demo</span>
                  </a>
                  <a
                    href={project.codeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/10 rounded-lg transition-all duration-300 text-sm font-semibold"
                  >
                    <Github size={16} />
                    <span>Code</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          variants={itemVariants}
          className="max-w-3xl mx-auto text-center py-16 px-8 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-color)] backdrop-blur-md shadow-xl"
        >
          <Code className="mx-auto mb-4 text-blue-400" size={40} />
          <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-3">More Projects Available</h3>
          <p className="text-[var(--text-secondary)] mb-6">
            These are just a few of my featured projects. I'm constantly working on new ideas
            and contributing to open source. Feel free to check out my GitHub for more!
          </p>
          <a
            href="https://github.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-500 hover:bg-blue-600 rounded-full font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/50"
          >
            View all on GitHub <ChevronRight size={20} />
          </a>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default Work;
