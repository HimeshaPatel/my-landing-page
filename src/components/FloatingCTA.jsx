import React from 'react'
import { motion } from "framer-motion";

const FloatingCTA = ({ handleClick }) => {
  return (
    <motion.button
      onClick={handleClick}
      className="fixed bottom-8 right-8 bg-gradient-to-r from-cyan-500 to-purple-500 text-white px-6 py-3 rounded-full shadow-lg hover:shadow-xl focus:outline-none z-40"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      Let's Build Your Site 🚀
    </motion.button>
  );
};

export default FloatingCTA;
