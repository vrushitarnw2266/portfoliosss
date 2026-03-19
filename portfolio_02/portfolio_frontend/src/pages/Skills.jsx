import { motion } from "framer-motion";
import {
    Code,
    FileText,
    Zap,
    Database,
    Package,
    Server,
    Layout,
    Palette,
    Lightbulb,
    Cpu,
    Terminal,
    GitBranch,
    Github,
    Globe,
    Layers,
    Monitor,
} from "lucide-react";

const Skills = () => {
    // Technology icons mapping
    const techIcons = {
        // Frontend
        "HTML/CSS": { icon: FileText, color: "from-orange-400 to-red-500", bg: "bg-orange-500/10" },
        JavaScript: { icon: Code, color: "from-yellow-400 to-yellow-500", bg: "bg-yellow-500/10" },
        React: { icon: Layout, color: "from-blue-400 to-cyan-500", bg: "bg-cyan-500/10" },
        "Tailwind CSS": { icon: Palette, color: "from-cyan-400 to-blue-500", bg: "bg-cyan-500/10" },
        Bootstrap: { icon: Layers, color: "from-purple-400 to-purple-600", bg: "bg-purple-500/10" },
        "Framer Motion": { icon: Zap, color: "from-pink-400 to-rose-500", bg: "bg-pink-500/10" },

        // Backend
        "Node.js": { icon: Server, color: "from-green-400 to-emerald-500", bg: "bg-green-500/10" },
        "Express.js": { icon: Server, color: "from-gray-400 to-gray-600", bg: "bg-gray-500/10" },
        "REST APIs": { icon: Globe, color: "from-indigo-400 to-indigo-600", bg: "bg-indigo-500/10" },

        // Databases
        MongoDB: { icon: Database, color: "from-green-500 to-green-700", bg: "bg-green-500/10" },

        // Tools
        "Git & GitHub": { icon: GitBranch, color: "from-orange-500 to-red-600", bg: "bg-orange-500/10" },
        "VS Code": { icon: Monitor, color: "from-blue-500 to-blue-700", bg: "bg-blue-500/10" },
        NPM: { icon: Package, color: "from-red-500 to-red-700", bg: "bg-red-500/10" },
        Postman: { icon: Lightbulb, color: "from-orange-400 to-orange-600", bg: "bg-orange-500/10" },
    };

    const skillCategories = [
        {
            title: "Frontend Ecosystem",
            subtitle: "Modern UI/UX Development",
            icon: Layout,
            skills: ["HTML/CSS", "JavaScript", "React", "Tailwind CSS", "Bootstrap", "Framer Motion"],
            gradient: "from-blue-600/20 to-cyan-600/20",
            accentBg: "bg-blue-500/10",
            accentText: "text-blue-400",
            accentHover: "hover:text-blue-400"
        },
        {
            title: "Backend & Systems",
            subtitle: "Server-side Architecture",
            icon: Server,
            skills: ["Node.js", "Express.js", "REST APIs"],
            gradient: "from-emerald-600/20 to-teal-600/20",
            accentBg: "bg-emerald-500/10",
            accentText: "text-emerald-400",
            accentHover: "hover:text-emerald-400"
        },
        {
            title: "Data Management",
            subtitle: "Database Design & Storage",
            icon: Database,
            skills: ["MongoDB"],
            gradient: "from-indigo-600/20 to-purple-600/20",
            accentBg: "bg-indigo-500/10",
            accentText: "text-indigo-400",
            accentHover: "hover:text-indigo-400"
        },
        {
            title: "Dev Tools & Flow",
            subtitle: "Workflow Optimization",
            icon: Terminal,
            skills: ["Git & GitHub", "VS Code", "NPM", "Postman"],
            gradient: "from-rose-600/20 to-orange-600/20",
            accentBg: "bg-rose-500/10",
            accentText: "text-rose-400",
            accentHover: "hover:text-rose-400"
        },
    ];

    // Animation variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1, delayChildren: 0.1 },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { type: "spring", stiffness: 100, damping: 15 },
        },
    };

    return (
        <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] relative overflow-hidden selection:bg-blue-500/30 transition-colors duration-300">
            {/* Background: Technical Grid Pattern */}
            <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
                {/* Animated Orbs for Depth */}
                <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-blue-600/5 rounded-full blur-[160px] animate-pulse opacity-50"></div>
                <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-purple-600/5 rounded-full blur-[160px] animate-pulse opacity-50" style={{ animationDelay: "3s" }}></div>

                {/* Technical Grid Overlay */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border-color)_1px,transparent_1px),linear-gradient(to_bottom,var(--border-color)_1px,transparent_1px)] bg-[size:24px_24px]"></div>
            </div>

            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="relative z-10 container mx-auto px-6 py-28 md:py-36"
            >
                {/* Section Header */}
                <motion.div variants={itemVariants} className="max-w-3xl mb-24">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-center gap-2 mb-6"
                    >
                        <div className="h-[1px] w-12 bg-blue-500/50"></div>
                        <span className="text-blue-400 font-mono text-sm tracking-[0.3em] uppercase">Tech Stack</span>
                    </motion.div>

                    <h1 className="text-5xl md:text-8xl font-black tracking-wide mb-8">
                        Expertise & <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-rose-400">
                            Toolbox
                        </span>
                    </h1>

                    <p className="text-[var(--text-secondary)] text-lg md:text-xl leading-relaxed max-w-2xl font-light">
                        I build modern, scalable web applications using a variety of cutting-edge technologies.
                        Focused on performance, accessibility, and exceptional user experience.
                    </p>
                </motion.div>

                {/* Categories Grid */}
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-16">
                    {skillCategories.map((category, idx) => (
                        <motion.div
                            key={category.title}
                            variants={itemVariants}
                            className="group"
                        >
                            <div className="flex items-center gap-5 mb-10">
                                <div className={`p-4 rounded-2xl ${category.accentBg} ${category.accentText} group-hover:scale-110 transition-transform duration-500`}>
                                    <category.icon size={32} strokeWidth={1.5} />
                                </div>
                                <div>
                                    <h2 className={`text-2xl font-bold tracking-tight text-[var(--text-primary)] mb-1 ${category.accentHover} transition-colors`}>
                                        {category.title}
                                    </h2>
                                    <p className="text-[var(--text-secondary)] font-medium text-sm uppercase tracking-wider">{category.subtitle}</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                                {category.skills.map((skillName) => {
                                    const tech = techIcons[skillName];
                                    const Icon = tech?.icon || Code;

                                    return (
                                        <motion.div
                                            key={skillName}
                                            whileHover={{ y: -5, scale: 1.02 }}
                                            className="group/card relative py-6 px-4 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-color)] hover:bg-[var(--bg-secondary)] hover:border-blue-500/30 transition-all duration-300 flex flex-col items-center justify-center text-center overflow-hidden shadow-sm"
                                        >
                                            {/* Hover Gradient Glow */}
                                            <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity"></div>

                                            <div className={`mb-4 p-3 rounded-xl bg-gradient-to-br ${tech?.color} text-white shadow-lg group-hover/card:scale-110 transition-transform duration-500`}>
                                                <Icon size={24} strokeWidth={2} />
                                            </div>

                                            <span className="text-sm font-semibold text-[var(--text-secondary)] group-hover/card:text-[var(--text-primary)] transition-colors">
                                                {skillName}
                                            </span>
                                        </motion.div>
                                    );
                                })}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Feature Highlights */}
                <motion.div
                    variants={itemVariants}
                    className="mt-32 pt-20 border-t border-white/5 grid grid-cols-1 md:grid-cols-3 gap-12"
                >
                    {[
                        { title: "Clean Architecture", desc: "Maintainable and scalable code structures." },
                        { title: "Performance First", desc: "Optimized for speed and fluid interactions." },
                        { title: "Adaptive Design", desc: "Seamless experiences across all devices." }
                    ].map((feature, i) => (
                        <div key={i} className="group cursor-default">
                            <h3 className="text-lg font-bold text-[var(--text-primary)] mb-3 group-hover:text-blue-400 transition-colors flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                                {feature.title}
                            </h3>
                            <p className="text-[var(--text-secondary)] text-sm leading-relaxed">{feature.desc}</p>
                        </div>
                    ))}
                </motion.div>
            </motion.div>
        </div>
    );
};

export default Skills;
