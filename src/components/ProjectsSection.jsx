import React from 'react'
import { motion } from "framer-motion";

// Import images
import fizziSodaImg from '../assets/images/fizzi-soda.png';
import iphoneImg from '../assets/images/iphone.png';
import portfolioImg from '../assets/images/portfolio.png';

const ProjectsSection = () => {
  const projects = [
    {
      title: "Fizzi Soda",
      description: "Interactive 3D portfolio built with Three.js and React.",
      image: fizziSodaImg,
      tags: ["WebGL", "React", "Three.js"],
      link: "#",
      liveUrl: "https://soda.product.style/",
    },
    {
      title: "iPhone 15 Pro Max",
      description: "Motion-rich landing page with subtle 3D effects.",
      image: iphoneImg,
      tags: ["Animation", "GSAP", "React"],
      link: "#",
      liveUrl: "https://iphone.product.style/",   
    },
    {
      title: "3D Portfolio Website",
      description: "Tailored e-commerce platform with futuristic UI/UX.",
      image: portfolioImg,
      tags: ["React", "Tailwind", "Stripe"],
      link: "#",
      liveUrl: "https://www.himeshapatel.com/",
    },
  ];

  return (
    <section className="relative py-20 bg-gradient-to-br from-gray-900 via-black to-gray-950 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            Our Projects
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            See some of our interactive, immersive, and neon-futuristic web projects.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.a
              key={index}
              href={project.link}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="group relative bg-black/40 backdrop-blur-md rounded-2xl shadow-[0_0_20px_rgba(0,255,255,0.2)] overflow-hidden border border-gray-800 hover:shadow-[0_0_30px_rgba(0,255,255,0.6)] transition-all duration-300"
            >
              {/* Project Image */}
              <div className="relative w-full h-48 overflow-hidden rounded-t-2xl">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                {/* Fallback for broken images */}
                <div 
                  className="hidden w-full h-full bg-gradient-to-br from-cyan-500/20 to-purple-500/20 items-center justify-center"
                >
                  <div className="text-center text-white">
                    <div className="text-4xl mb-2">🚀</div>
                    <div className="text-sm font-medium">{project.title}</div>
                  </div>
                </div>
              </div>
              
              {/* Card Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white mb-2">{project.title}</h3>
                <p className="text-gray-300 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="text-xs text-cyan-400 bg-white/10 px-2 py-1 rounded-full backdrop-blur-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                {/* Action Buttons */}
                <div className="flex gap-3">
                  <motion.a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold py-2 px-4 rounded-lg hover:shadow-[0_0_15px_rgba(0,255,255,0.5)] transition-all duration-300 text-center"
                  >
                    🌐 Live Preview
                  </motion.a>
                  <motion.a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 bg-gray-700/50 text-gray-300 text-sm font-semibold py-2 px-4 rounded-lg hover:bg-gray-600/50 hover:text-white transition-all duration-300 text-center border border-gray-600/50"
                  >
                    📁 Code
                  </motion.a>
                </div>
              </div>

              {/* Neon Glow Border */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-gradient-to-r from-cyan-400 via-fuchsia-500 to-purple-600 rounded-2xl pointer-events-none"></div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
