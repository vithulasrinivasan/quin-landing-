import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const HeroSection = () => {
  const { scrollYProgress } = useScroll();

  // Animate the circle scaling as you scroll
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 1.5]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [1, 0.6]);

  return (
    <section className="relative flex flex-col justify-center items-center text-center mt-16 px-6 md:px-12 min-h-[100vh] overflow-hidden">
      {/* Expanding background gradient */}
      <motion.div
        style={{
          scale,
          opacity,
        }}
        className="absolute top-1/2 -translate-y-1/2 flex justify-center items-center"
      >
        <div className="w-[600px] md:w-[900px] h-[600px] md:h-[900px] bg-gradient-to-b from-purple-400/50 via-purple-700/30 to-transparent rounded-full blur-3xl"></div>
      </motion.div>

      {/* Text content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="relative z-10 max-w-2xl"
      >
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="uppercase text-xs text-purple-300 tracking-widest mb-2"
        >
          Welcome to Quin
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-4xl md:text-6xl font-bold leading-tight mb-4"
        >
          Blockchain Built <br /> for Utility
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-gray-300 text-base md:text-lg mb-6"
        >
          Blockchain infrastructure designed for reliability, efficiency, and
          real-world impact.
        </motion.p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          className="bg-white text-black font-semibold px-6 py-3 rounded-md hover:bg-gray-200 transition"
        >
          Get Started
        </motion.button>
      </motion.div>
    </section>
  );
};

export default HeroSection;
