import React from 'react'
import { motion } from "framer-motion";

const AboutSection = () => {
  const features = [
    {
      icon: "🚀",
      title: "High-performance websites",
      description: "Websites that load in milliseconds and perform flawlessly across devices."
    },
    {
      icon: "⚡",
      title: "Captivating Animations",
      description: "Cutting-edge animations that engage your audience and boost interactivity."
    },
    {
      icon: "🎨",
      title: "Modern Design",
      description: "Beautiful, responsive designs that bring your brand to life and stand out."
    }
  ];

  return (
    <section id="about" className="relative py-20 bg-gradient-to-br from-gray-900 via-black to-gray-950 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-16 text-white bg-clip-text text-transparent]"
        >
          Why Choose Us?
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="text-center p-8 bg-black/40 backdrop-blur-md rounded-2xl border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-white mb-4">{feature.title}</h3>
              <p className="text-gray-300 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
