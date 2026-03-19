import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-pink-100 via-yellow-50 to-blue-100">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-20">
        {/* LEFT CONTENT */}
        <div className="flex-1">
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-extrabold text-purple-700 leading-tight"
          >
            Welcome to <span className="text-pink-600">MiniSchool</span>
          </motion.h1>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-5 text-gray-700 text-lg max-w-xl"
          >
            A joyful, safe, and creative place where little learners explore,
            play, and grow. Perfect for ages 2–6 with fun activities and guided
            learning!
          </motion.p>

          {/* NEW SUMMARY */}
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.25 }}
            className="mt-4 text-gray-600 text-base max-w-xl"
          >
            Our mission is to provide a warm and nurturing environment that
            encourages curiosity, boosts confidence, and builds early learning
            foundations that last a lifetime.
          </motion.p>

          {/* BUTTONS */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-8 flex gap-4"
          >
            <a
              href="/admission"
              className="px-8 py-4 bg-purple-600 text-white font-semibold rounded-xl shadow-lg hover:bg-purple-700 transition"
            >
              Apply Now
            </a>

            <a
              href="/classes"
              className="px-8 py-4 bg-white text-purple-700 font-semibold rounded-xl border border-gray-300 shadow-md hover:bg-gray-100 transition"
            >
              Our Classes
            </a>
          </motion.div>

          {/* ICON GRID */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-10 flex gap-4"
          >
            <div className="w-20 h-20 rounded-3xl bg-pink-300 flex items-center justify-center shadow-md text-4xl">
              🎨
            </div>
            <div className="w-20 h-20 rounded-3xl bg-green-300 flex items-center justify-center shadow-md text-4xl">
              🧸
            </div>
            <div className="w-20 h-20 rounded-3xl bg-blue-300 flex items-center justify-center shadow-md text-4xl">
              📚
            </div>
          </motion.div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="flex-1 flex justify-center">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="w-[420px] h-[420px] rounded-3xl card-shadow bg-gradient-to-br from-white/70 to-white/40 backdrop-blur-xl flex items-center justify-center"
          >
            <img
              src="src/images/happykid.jpg"
              alt="Happy Kids Illustration"
              className="w-[360px] h-[360px] object-contain"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
