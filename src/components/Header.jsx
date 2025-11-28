import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from "framer-motion";
import { FaTimes } from "react-icons/fa";
import logo from '../assets/images/product-style-logo.png';

const Header = ({ activeSection }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  
  const handleNavClick = (sectionId) => {
    console.log('Navigation clicked:', sectionId);
    
    // Close mobile menu if open
    setIsMobileMenuOpen(false);
    
    // Small delay to ensure menu closes before scrolling
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      console.log('Element found:', element);
      
      if (element) {
        console.log('Scrolling to element');
        
        // Get the element position with proper offset for fixed header
        const headerHeight = 100;
        const elementPosition = element.offsetTop - headerHeight;
        
        // Try multiple scrolling methods for maximum compatibility
        try {
          // Method 1: Modern smooth scrolling
          window.scrollTo({
            top: Math.max(0, elementPosition),
            behavior: 'smooth'
          });
        } catch {
          console.log('Smooth scroll failed, using instant scroll');
          // Method 2: Instant scroll fallback
          window.scrollTo(0, Math.max(0, elementPosition));
        }
        
        // Method 3: Alternative approach using scrollIntoView as backup
        setTimeout(() => {
          element.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
          });
        }, 50);
      } else {
        console.log('Element not found with ID:', sectionId);
      }
    }, 100); // Small delay for mobile menu animation
  };

  return (
  <header className="fixed top-0 left-0 w-full z-50 bg-black/50 backdrop-blur-xl border-b border-white/10 shadow-[0_0_15px_rgba(139,92,246,0.4)]">
  <div className="max-w-7xl mx-auto flex justify-between items-center py-4 px-6">
    {/* Logo */}
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="text-2xl font-extrabold tracking-wide"
    >
      <a href="#" className="flex items-center gap-2">
       <img src={logo} alt="Logo" width={150}  />
      </a>
    </motion.div>

    {/* Desktop Menu */}
    <nav className="hidden md:flex space-x-10 font-medium items-center">
      {[
        { name: "Home", id: "hero" },
        { name: "Services", id: "services" },
        { name: "Why Choose Us", id: "about" },
        { name: "Contact", id: "cta" }
      ].map((item, i) => (
        <motion.button
          key={i}
          onClick={() => handleNavClick(item.id)}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className={`relative px-2 transition-colors duration-300 ${
            activeSection === item.id
              ? "text-purple-400 drop-shadow-[0_0_6px_rgba(168,85,247,0.9)]"
              : "text-gray-300 hover:text-purple-300"
          }`}
        >
          {item.name}
          {activeSection === item.id && (
            <motion.div
              layoutId="underline"
              className="absolute -bottom-1 left-0 right-0 h-[2px] bg-gradient-to-r from-purple-400 to-blue-400 rounded-full"
            />
          )}
        </motion.button>
      ))}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Link
          to="/ads"
          className={`relative px-2 transition-colors duration-300 ${
            location.pathname === '/ads'
              ? "text-purple-400 drop-shadow-[0_0_6px_rgba(168,85,247,0.9)]"
              : "text-gray-300 hover:text-purple-300"
          }`}
        >
          Advertising
          {location.pathname === '/ads' && (
            <motion.div
              layoutId="underline"
              className="absolute -bottom-1 left-0 right-0 h-[2px] bg-gradient-to-r from-purple-400 to-blue-400 rounded-full"
            />
          )}
        </Link>
      </motion.div>
    </nav>

    {/* Mobile Menu Button */}
    <div className="md:hidden">
      <button
        onClick={() => setIsMobileMenuOpen(prev => !prev)}
        className="text-gray-200 text-3xl focus:outline-none hover:text-purple-400 transition-colors"
      >
        {isMobileMenuOpen ? <FaTimes /> : <span>&#9776;</span>}
      </button>
    </div>
  </div>

  {/* Mobile Menu */}
  <AnimatePresence>
    {isMobileMenuOpen && (
      <motion.nav
        className="md:hidden bg-black/90 backdrop-blur-lg border-t border-white/10 shadow-xl"
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: "auto", opacity: 1 }}
        exit={{ height: 0, opacity: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex flex-col space-y-6 p-6 text-lg font-medium">
          {[
            { name: "Home", id: "hero" },
            { name: "Services", id: "services" },
            { name: "Why Choose Us", id: "about" },
            { name: "Contact", id: "cta" }
          ].map((item, i) => (
            <motion.button
              key={i}
              onClick={(e) => {
                e.preventDefault();
                console.log('Mobile menu button clicked for:', item.id);
                handleNavClick(item.id);
              }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`hover:text-purple-400 transition-colors text-left w-full py-2 px-4 rounded-lg hover:bg-white/5 ${
                activeSection === item.id
                  ? "text-purple-400 drop-shadow-[0_0_6px_rgba(168,85,247,0.9)]"
                  : "text-gray-300"
              }`}
            >
              {item.name}
            </motion.button>
          ))}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Link
              to="/ads"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`block hover:text-purple-400 transition-colors text-left w-full py-2 px-4 rounded-lg hover:bg-white/5 ${
                location.pathname === '/ads'
                  ? "text-purple-400 drop-shadow-[0_0_6px_rgba(168,85,247,0.9)]"
                  : "text-gray-300"
              }`}
            >
              Advertising
            </Link>
          </motion.div>
        </div>
      </motion.nav>
    )}
  </AnimatePresence>
</header>

  );
};

export default Header;
