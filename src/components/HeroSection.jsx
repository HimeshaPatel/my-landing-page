import React from 'react'
import { motion } from "framer-motion";

const HeroSection = ({ setIsModalOpen }) => {
  return (
    <section
      id="hero"
      className="relative h-screen flex items-center justify-center text-white text-center overflow-hidden bg-gradient-to-br from-black via-[#0A0A1A] to-[#1a0033]"
    >
      {/* Static Gradient Blobs */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-cyan-500 rounded-full blur-[160px] opacity-30"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-fuchsia-600 rounded-full blur-[180px] opacity-30"></div>
      </div>

      {/* Futuristic Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,255,255,0.15)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,255,255,0.15)_1px,transparent_1px)] bg-[size:40px_40px] opacity-30 pointer-events-none z-5"></div>

      {/* Static Accent Circles */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full blur-2xl opacity-30" />
      <div className="absolute bottom-32 right-20 w-40 h-40 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full blur-2xl opacity-25" />

      {/* Hero Content */}
      <div className="relative z-20 px-4 max-w-5xl flex flex-col items-center">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-6"
        >
          <p className="uppercase tracking-wide text-sm font-medium text-cyan-400 mb-3">
            Next-Gen 3D Experiences
          </p>
          <h1 className="text-5xl md:text-7xl font-extrabold mb-4 leading-tight">
            We Build{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-fuchsia-500 to-purple-600 bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(0,255,255,0.8)]">
              Futuristic
            </span>
          </h1>
          <h2 className="text-3xl md:text-5xl font-semibold text-gray-200">
            3D Websites
          </h2>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg md:text-xl mb-8 max-w-3xl text-gray-400 leading-relaxed"
        >
          We design immersive, high-performance 3D websites with a futuristic edge —
          interactive, neon-powered, and unforgettable.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col md:flex-row gap-4 mb-12"
        >
          <motion.button
            onClick={() => setIsModalOpen(true)}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-full shadow-[0_0_20px_#00faff] hover:shadow-[0_0_40px_#00faff] transition-all duration-300"
          >
            Start Your Project
          </motion.button>
          <motion.a
            href="#services"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 border-2 border-cyan-400 text-cyan-300 rounded-full hover:bg-cyan-400/10 transition-all duration-300"
          >
            View Our Work
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
