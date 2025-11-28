import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaArrowLeft, FaGoogle, FaFacebook, FaChartLine, FaBullhorn, FaRocket, FaUsers, FaPlay, FaTimes, FaChevronLeft, FaChevronRight, FaExpand } from 'react-icons/fa';
import logo from './assets/images/product-style-logo.png';

// Video Modal Component
const VideoModal = ({ isOpen, onClose, videoData, currentIndex, onNext, onPrev, totalVideos }) => {
  const modalVideoRef = useRef(null);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    // Handle arrow key navigation
    const handleArrowKeys = (e) => {
      if (e.key === 'ArrowLeft' && currentIndex > 0) onPrev();
      if (e.key === 'ArrowRight' && currentIndex < totalVideos - 1) onNext();
    };

    if (isOpen) {
      document.addEventListener('keydown', handleArrowKeys);
    }

    return () => {
      document.removeEventListener('keydown', handleArrowKeys);
    };
  }, [isOpen, currentIndex, totalVideos, onNext, onPrev]);

  if (!isOpen || !videoData) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-xl"
          onClick={onClose}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 z-[110] p-3 bg-purple-600/80 hover:bg-purple-600 rounded-full transition-all duration-300 hover:scale-110 hover:shadow-[0_0_20px_rgba(139,92,246,0.8)]"
          >
            <FaTimes className="text-2xl" />
          </button>

          {/* Navigation Info */}
          <div className="absolute top-6 left-6 z-[110] px-4 py-2 bg-purple-600/80 backdrop-blur-sm rounded-full">
            <span className="text-sm font-semibold">{currentIndex + 1} / {totalVideos}</span>
          </div>

          {/* Previous Button */}
          {currentIndex > 0 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onPrev();
              }}
              className="absolute left-6 top-1/2 -translate-y-1/2 z-[110] p-4 bg-purple-600/80 hover:bg-purple-600 rounded-full transition-all duration-300 hover:scale-110 hover:shadow-[0_0_20px_rgba(139,92,246,0.8)]"
            >
              <FaChevronLeft className="text-2xl" />
            </button>
          )}

          {/* Next Button */}
          {currentIndex < totalVideos - 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onNext();
              }}
              className="absolute right-6 top-1/2 -translate-y-1/2 z-[110] p-4 bg-purple-600/80 hover:bg-purple-600 rounded-full transition-all duration-300 hover:scale-110 hover:shadow-[0_0_20px_rgba(139,92,246,0.8)]"
            >
              <FaChevronRight className="text-2xl" />
            </button>
          )}

          {/* Video Container */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="relative max-w-5xl w-full mx-4 md:mx-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-[0_0_60px_rgba(139,92,246,0.6)] border-2 border-purple-500/50">
              <video
                ref={modalVideoRef}
                key={videoData.video}
                src={videoData.video}
                autoPlay
                loop
                controls
                className="w-full max-h-[80vh] object-contain bg-black"
              />
              
              {/* Video Info Overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-6">
                <span className="inline-block px-3 py-1 mb-2 text-xs font-semibold bg-purple-600 rounded-full">
                  {videoData.category}
                </span>
                <h3 className="text-2xl md:text-3xl font-bold mb-2">{videoData.title}</h3>
                <p className="text-sm text-gray-300">Click outside or press ESC to close • Use arrow keys to navigate</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// Lazy Video Component with Intersection Observer
const LazyVideo = ({ src, title, category, index, onClick }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const videoRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const currentContainer = containerRef.current;
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !isVisible) {
            setIsVisible(true);
          }
        });
      },
      {
        rootMargin: '50px', // Start loading 50px before entering viewport
        threshold: 0.1
      }
    );

    if (currentContainer) {
      observer.observe(currentContainer);
    }

    return () => {
      if (currentContainer) {
        observer.unobserve(currentContainer);
      }
    };
  }, [isVisible]);

  const handleLoadedData = () => {
    setIsLoaded(true);
  };

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onClick={onClick}
      className="group relative overflow-hidden rounded-2xl border-2 border-purple-500/30 hover:border-purple-400/60 transition-all duration-300 hover:shadow-[0_0_30px_rgba(139,92,246,0.5)] bg-black/50 cursor-pointer"
    >
      <div className="relative aspect-[9/16] overflow-hidden bg-gray-900">
        {/* Expand Icon on Hover */}
        <div className="absolute top-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="p-2 bg-purple-600/90 backdrop-blur-sm rounded-full shadow-lg">
            <FaExpand className="text-white text-lg" />
          </div>
        </div>
        {isVisible ? (
          <>
            <video
              ref={videoRef}
              src={src}
              loop
              muted
              playsInline
              autoPlay
              preload="metadata"
              onLoadedData={handleLoadedData}
              className={`w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ${
                isLoaded ? 'opacity-100' : 'opacity-0'
              }`}
            />
            {!isLoaded && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex flex-col items-center gap-3">
                  <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
                  <span className="text-sm text-gray-400">Loading...</span>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-purple-900/20 to-blue-900/20">
            <FaPlay className="text-4xl text-purple-400/50" />
          </div>
        )}
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40 opacity-60 group-hover:opacity-40 transition-opacity duration-300"></div>
        
        {/* Info Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
          <span className="inline-block px-3 py-1 mb-3 text-xs font-semibold bg-purple-600/80 backdrop-blur-sm rounded-full">
            {category}
          </span>
          <h3 className="text-xl font-bold text-white drop-shadow-lg">
            {title}
          </h3>
        </div>

        {/* Glowing Border Effect on Hover */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-blue-500/20 blur-xl"></div>
        </div>
      </div>
    </motion.div>
  );
};

const Ads = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);

  const adServices = [
    {
      icon: <FaGoogle className="text-5xl text-blue-500" />,
      title: "Google Ads Management",
      description: "Maximize ROI with expertly managed Google Ads campaigns targeting your ideal customers.",
      features: ["Search Ads", "Display Network", "Shopping Ads", "YouTube Ads"]
    },
    {
      icon: <FaFacebook className="text-5xl text-blue-600" />,
      title: "Social Media Advertising",
      description: "Engage your audience on Facebook, Instagram, and LinkedIn with compelling ad campaigns.",
      features: ["Facebook Ads", "Instagram Ads", "LinkedIn Ads", "TikTok Ads"]
    },
    {
      icon: <FaChartLine className="text-5xl text-green-500" />,
      title: "Performance Analytics",
      description: "Track, measure, and optimize your ad performance with detailed analytics and insights.",
      features: ["Real-time Tracking", "Custom Reports", "A/B Testing", "Conversion Optimization"]
    },
    {
      icon: <FaBullhorn className="text-5xl text-purple-500" />,
      title: "Brand Awareness Campaigns",
      description: "Build brand recognition and reach new audiences with strategic awareness campaigns.",
      features: ["Display Ads", "Video Campaigns", "Retargeting", "Audience Expansion"]
    }
  ];

  const videoAds = [
    { video: '/src/assets/videos/Choclate ice Cream.mp4', title: "Chocolate Ice Cream", category: "Food & Beverage" },
    { video: '/src/assets/videos/Chocolate Donut.mp4', title: "Chocolate Donut", category: "Bakery" },
    { video: '/src/assets/videos/coffee.mp4', title: "Coffee", category: "Beverages" },
    { video: '/src/assets/videos/Cool Drink.mp4', title: "Cool Drink", category: "Refreshments" },
    { video: '/src/assets/videos/cup cake.mp4', title: "Cupcake", category: "Desserts" },
    { video: '/src/assets/videos/GREEN APPLE.mp4', title: "Green Apple", category: "Fresh Produce" }
  ];

  const handleVideoClick = (index) => {
    setCurrentVideoIndex(index);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
  };

  const handleNextVideo = () => {
    if (currentVideoIndex < videoAds.length - 1) {
      setCurrentVideoIndex(currentVideoIndex + 1);
    }
  };

  const handlePrevVideo = () => {
    if (currentVideoIndex > 0) {
      setCurrentVideoIndex(currentVideoIndex - 1);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-black text-white">
      {/* Header */}
      <header className="fixed top-0 left-0 w-full z-50 bg-black/50 backdrop-blur-xl border-b border-white/10 shadow-[0_0_15px_rgba(139,92,246,0.4)]">
        <div className="max-w-7xl mx-auto flex justify-between items-center py-4 px-6">
          <Link to="/" className="flex items-center gap-2">
            <img src={logo} alt="Logo" width={150} />
          </Link>
          <Link 
            to="/" 
            className="flex items-center gap-2 text-gray-300 hover:text-purple-400 transition-colors"
          >
            <FaArrowLeft />
            <span>Back to Home</span>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-extrabold mb-6 bg-gradient-to-r from-purple-400 via-pink-500 to-blue-500 bg-clip-text text-transparent"
          >
            Advertising That Delivers
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-12"
          >
            Drive targeted traffic, increase conversions, and grow your business with our expert digital advertising solutions.
          </motion.p>
         
        </div>
      </section>

      {/* Video Showcase Section */}
      <section className="py-20 px-6 bg-black/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-500 to-blue-500 bg-clip-text text-transparent">
              Creative Ad Campaigns
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Watch how we bring products to life with stunning visual storytelling and engaging video advertisements
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {videoAds.map((ad, index) => (
              <LazyVideo
                key={index}
                src={ad.video}
                title={ad.title}
                category={ad.category}
                index={index}
                onClick={() => handleVideoClick(index)}
              />
            ))}
          </div>

          {/* Stats Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {[
              { number: "98%", label: "Client Satisfaction" },
              { number: "500+", label: "Campaigns Launched" },
              { number: "3.5M+", label: "Views Generated" },
              { number: "250%", label: "Average ROI Increase" }
            ].map((stat, index) => (
              <div
                key={index}
                className="text-center p-6 bg-gradient-to-br from-purple-900/30 to-blue-900/30 rounded-xl border border-purple-500/20"
              >
                <div className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent mb-2">
                  {stat.number}
                </div>
                <div className="text-sm md:text-base text-gray-300">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Grid Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
              Our Advertising Services
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Comprehensive digital advertising solutions tailored to your business needs
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {adServices.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gradient-to-br from-purple-900/40 to-blue-900/40 p-8 rounded-2xl border border-purple-500/30 hover:border-purple-400/60 transition-all duration-300 hover:shadow-[0_0_30px_rgba(139,92,246,0.4)]"
              >
                <div className="mb-6">{service.icon}</div>
                <h3 className="text-3xl font-bold mb-4">{service.title}</h3>
                <p className="text-gray-300 mb-6">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-gray-200">
                      <span className="text-purple-400">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-purple-900/50 to-blue-900/50">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Ready to Boost Your Business?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-300 mb-8"
          >
            Let's create a winning advertising strategy tailored to your business goals.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <Link
              to="/?scroll=cta"
              className="inline-block px-10 py-5 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full text-xl font-bold hover:shadow-[0_0_40px_rgba(139,92,246,0.8)] transition-all duration-300 transform hover:scale-105"
            >
              Schedule a Free Consultation
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto text-center text-gray-400">
          <p>&copy; 2025 Product Style. All rights reserved.</p>
        </div>
      </footer>

      {/* Video Modal */}
      <VideoModal
        isOpen={modalOpen}
        onClose={handleCloseModal}
        videoData={videoAds[currentVideoIndex]}
        currentIndex={currentVideoIndex}
        onNext={handleNextVideo}
        onPrev={handlePrevVideo}
        totalVideos={videoAds.length}
      />
    </div>
  );
};

export default Ads;

