import React from 'react'
import { motion } from "framer-motion";

const ServicesSection = () => {
  const services = [
    {
      icon: "🚀",
      title: "3D Websites",
      description: "Create immersive 3D experiences powered by WebGL and Three.js that engage your audience like never before.",
      color: "from-cyan-400 to-blue-500",
    },
    {
      icon: "🎨",
      title: "Animated Landing Pages",
      description: "Bring your brand to life with modern motion design and smooth animations that tell your story.",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: "⚡",
      title: "Custom Websites",
      description: "Tailored websites built from scratch for startups, businesses, and creators who demand excellence.",
      color: "from-green-400 to-emerald-500",
    },
  ];

  return (
    <section id="services" className="relative py-20 bg-gradient-to-br from-black via-[#0A0A1A] to-[#1a0033] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white bg-clip-text text-transparent ">
            Our Services
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            We specialize in creating cutting-edge digital experiences that stand out from the crowd.
          </p>
        </motion.div>

        {/* Service Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group relative p-8 bg-[#11111F]/80 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-[0_0_30px_rgba(0,255,255,0.6)] transition-all duration-300 border border-gray-700/50"
            >
              {/* Neon Gradient Overlay on Hover */}
              <div className={`absolute inset-0 bg-gradient-to-r ${service.color} opacity-0 group-hover:opacity-25 rounded-2xl transition-opacity duration-300 blur-xl`}></div>
              <div className="relative z-10">
                <div className="text-4xl mb-4 drop-shadow-[0_0_12px_rgba(0,255,255,0.8)]">{service.icon}</div>
                <h3 className="text-xl font-semibold mb-4 text-white">{service.title}</h3>
                <p className="text-gray-300 leading-relaxed">{service.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
