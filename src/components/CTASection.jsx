import React from 'react'
import { motion } from "framer-motion";

const CTASection = ({ setIsModalOpen }) => {
  return (
   <section
  id="cta"
  className="relative py-28 text-center overflow-hidden bg-gradient-to-br from-purple-900 via-black to-blue-900"
>
  {/* Abstract Glow Blobs */}
  <div className="absolute top-[-100px] left-[-100px] w-[400px] h-[400px] bg-purple-500/40 rounded-full blur-[160px] animate-pulse"></div>
  <div className="absolute bottom-[-100px] right-[-100px] w-[400px] h-[400px] bg-blue-500/40 rounded-full blur-[160px] animate-pulse delay-2000"></div>

  {/* Decorative Gradient Mesh */}
  <div className="absolute inset-0 opacity-30 bg-[radial-gradient(ellipse_at_center,_rgba(255,255,255,0.15),_transparent_70%)]"></div>

  {/* Floating Particles */}
  <div className="absolute inset-0">
    <span className="absolute w-2 h-2 bg-pink-400 rounded-full top-1/3 left-1/4 blur-sm animate-bounce"></span>
    <span className="absolute w-3 h-3 bg-blue-400 rounded-full top-2/3 right-1/3 blur-md animate-pulse"></span>
    <span className="absolute w-2 h-2 bg-purple-400 rounded-full bottom-1/4 left-1/2 blur animate-ping"></span>
  </div>

  <div className="relative z-10">
    <motion.h2
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="text-5xl p-2.5 md:text-6xl font-extrabold mb-6 bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(236,72,153,0.8)]"
    >
      Let’s Build Something Amazing
    </motion.h2>

    <motion.p
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      viewport={{ once: true }}
      className="max-w-2xl mx-auto mb-10 text-lg text-gray-200 leading-relaxed"
    >
      Supercharge your brand with{" "}
      <span className="text-pink-300 font-semibold">interactive design</span>,{" "}
      <span className="text-blue-300 font-semibold">stunning visuals</span>, and{" "}
      <span className="text-purple-300 font-semibold">seamless experiences</span>.
    </motion.p>

   <motion.button
  onClick={() => setIsModalOpen(true)}
  whileHover={{ scale: 1.08 }}
  whileTap={{ scale: 0.95 }}
  className="relative px-12 py-5 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white text-lg font-semibold rounded-full shadow-lg transition-all duration-300 animate-glow"
>
  🚀 Contact Us Today
  {/* Neon glow ring */}
  <span className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 opacity-50 blur-xl animate-pulse"></span>
</motion.button>

  </div>
</section>


  );
};

export default CTASection;
