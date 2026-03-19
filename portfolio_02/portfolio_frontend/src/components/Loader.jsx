import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code, Cpu, Terminal, Database } from "lucide-react";

const Loader = () => {
  const [percent, setPercent] = useState(0);
  const [currentAction, setCurrentAction] = useState("Initializing...");

  const actions = [
    "Decrypting core modules...",
    "Bypassing secure firewalls...",
    "Accessing kernel assets...",
    "Injecting JavaScript runtime...",
    "Loading React components...",
    "Compiling UI architecture...",
    "Establishing developer session...",
    "System ready."
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setPercent((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + Math.floor(Math.random() * 5) + 1;
      });
    }, 100);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const actionIndex = Math.min(
      Math.floor((percent / 100) * actions.length),
      actions.length - 1
    );
    setCurrentAction(actions[actionIndex]);
  }, [percent]);

  return (
    <div className="fixed inset-0 bg-black flex items-center justify-center z-[9999] overflow-hidden font-mono text-green-400">

      {/* MATRIX RAIN BACKGROUND */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="matrix-rain"></div>
      </div>

      {/* FLOATING TECH ICONS */}
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute top-20 left-20 text-green-500/40"
      >
        <Code size={40} />
      </motion.div>

      <motion.div
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute bottom-20 right-20 text-green-500/40"
      >
        <Cpu size={40} />
      </motion.div>

      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute top-40 right-40 text-green-500/30"
      >
        <Database size={35} />
      </motion.div>

      {/* MAIN TERMINAL */}
      <div className="relative w-full max-w-lg bg-[#05080f] border border-green-500/30 rounded-xl shadow-2xl p-8">

        {/* VP GLITCH LOGO */}
        <div className="flex justify-center mb-8">
          <motion.div
            animate={{
              textShadow: [
                "0px 0px 10px #00ff88",
                "0px 0px 20px #00ff88",
                "0px 0px 10px #00ff88"
              ]
            }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-5xl font-black text-green-400 tracking-widest"
          >
            &lt;VP/&gt;
          </motion.div>
        </div>

        {/* TERMINAL OUTPUT */}
        <div className="mb-6">
          <p className="text-xs text-green-500 mb-2">
            root@developer:~#
          </p>

          <AnimatePresence mode="wait">
            <motion.p
              key={currentAction}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="text-sm"
            >
              {currentAction}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* PROGRESS BAR */}
        <div className="h-3 bg-black border border-green-500/40 rounded overflow-hidden mb-4">

          <motion.div
            className="h-full bg-gradient-to-r from-green-400 to-green-600"
            style={{ width: `${percent}%` }}
            transition={{ duration: 0.4 }}
          />

        </div>

        <div className="flex justify-between text-xs">
          <span>Loading system modules</span>
          <span>{percent}%</span>
        </div>

        {/* 3D ROTATING RING */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-20 h-20 border-2 border-green-500/40 rounded-full"
        />

      </div>

      {/* FOOTER MESSAGE */}
      <motion.div
        animate={{ opacity: [0.2, 1, 0.2] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 text-xs text-green-500 tracking-widest"
      >
        ESTABLISHING SECURE CONNECTION...
      </motion.div>

    </div>
  );
};

export default Loader;