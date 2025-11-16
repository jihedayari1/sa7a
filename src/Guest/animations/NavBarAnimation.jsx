import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Shuffle from './Shuffle';
import SplashCursor from './SplashCursor';

export default function AnimatedMenu({ open, onClose }) {
  const navigate = useNavigate();

  const texts = [
    "Build your resume land your dream job",
    "Upgrade your skills ace every interview",
    "Get matched with the jobs made for you",
    "Practice improve impress every time",
    "Your skills your story AI makes it shine",
    "From first click to offer letter we take you there",
    "Secure smart tailored for your career success",
    "Turn your potential into your next job",
    "Create perfect resumes get noticed fast",
    "Master interviews get the job you deserve"
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!open) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % texts.length);
    }, 2500);

    return () => clearInterval(interval);
  }, [open, texts.length]);

  const handleNavigate = (path) => {
    navigate(path);
    onClose();
  };

  // Text carousel animation variants
  const textCarouselVariants = {
    enter: { 
      y: 80, 
      opacity: 0,
      scale: 0.9,
      filter: "blur(10px)"
    },
    center: { 
      y: 0, 
      opacity: 1,
      scale: 1,
      filter: "blur(0px)"
    },
    exit: { 
      y: -80, 
      opacity: 0,
      scale: 1.1,
      filter: "blur(10px)"
    }
  };

  // Gradient colors for each text line
  const gradients = [
    "linear-gradient(135deg, #00ff87 0%, #60efff 50%, #0061ff 100%)",
    "linear-gradient(135deg, #ff6b6b 0%, #ffd93d 50%, #6bcf7f 100%)",
    "linear-gradient(135deg, #ff0080 0%, #ff8c00 50%, #40e0d0 100%)",
    "linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)",
    "linear-gradient(135deg, #a8ff78 0%, #78ffd6 50%, #007991 100%)",
    "linear-gradient(135deg, #fdbb2d 0%, #22c1c3 50%, #ff00cc 100%)",
    "linear-gradient(135deg, #ff00cc 0%, #333399 50%, #00ffcc 100%)",
    "linear-gradient(135deg, #ff9a00 0%, #ff0066 50%, #ff00cc 100%)",
    "linear-gradient(135deg, #00c9ff 0%, #92fe9d 50%, #ff00ff 100%)",
    "linear-gradient(135deg, #ff00ff 0%, #00ffff 50%, #ffff00 100%)"
  ];

  const menuItems = [
    { label: "HOME", path: "/home" },
    { label: "ABOUT US", path: "/about-us" },
    { label: "HOW IT WORKS", path: "/how-it-works" },
    { label: "PRICING", path: "/pricingguest" },
    { label: "LOGIN", path: "/login" },
    { label: "GET STARTED", path: "/register" },
  ];

  return (
    <AnimatePresence>
      {open && (
        <>
          <SplashCursor />
          <motion.div
            key={open ? "menu-open" : "menu-closed"}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 w-full h-full z-[100] flex flex-col md:flex-row overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, #0a0e27 0%, #1a1464 25%, #2d1b69 50%, #1e3a8a 75%, #0c4a6e 100%)'
            }}
          >
            {/* Animated grid pattern */}
            <div className="absolute inset-0 opacity-30">
              <svg className="w-full h-full">
                <defs>
                  <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
                    <path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgba(6,182,212,0.4)" strokeWidth="1"/>
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
              </svg>
            </div>

            {/* Animated orbs */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <motion.div
                className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full"
                animate={{
                  background: [
                    "radial-gradient(circle, rgba(0,255,135,0.3) 0%, transparent 70%)",
                    "radial-gradient(circle, rgba(255,0,204,0.3) 0%, transparent 70%)",
                    "radial-gradient(circle, rgba(0,199,255,0.3) 0%, transparent 70%)",
                  ]
                }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.div
                className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full"
                animate={{
                  background: [
                    "radial-gradient(circle, rgba(255,0,204,0.2) 0%, transparent 70%)",
                    "radial-gradient(circle, rgba(0,255,255,0.2) 0%, transparent 70%)",
                    "radial-gradient(circle, rgba(255,215,0,0.2) 0%, transparent 70%)",
                  ]
                }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>

            {/* LEFT SIDE - SINGLE VIBRANT TEXT CAROUSEL */}
            <div className="w-full md:w-1/2 flex items-center justify-center p-4 md:p-8">
              <div className="relative w-full max-w-4xl">
                {/* Main Text Carousel */}
                <div className="relative h-48 sm:h-64 md:h-96 flex items-center justify-center">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`text-${currentIndex}`}
                      variants={textCarouselVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{ 
                        duration: 1.2, 
                        ease: [0.25, 0.1, 0.25, 1] 
                      }}
                      className="text-center relative z-20 px-2 sm:px-4"
                    >
                      <h2 
                        className="
                          text-2xl sm:text-4xl md:text-6xl font-black leading-tight tracking-tight
                          max-w-xs sm:max-w-lg md:max-w-2xl mx-auto
                        "
                        style={{
                          background: gradients[currentIndex],
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                          backgroundClip: 'text',
                          textShadow: '0 0 30px rgba(255,255,255,0.3)',
                          lineHeight: '1.2'
                        }}
                      >
                        {texts[currentIndex]}
                      </h2>
                      {/* Glow effect */}
                      <div 
                        className="absolute inset-0 blur-xl opacity-50 z-[-1]"
                        style={{
                          background: gradients[currentIndex],
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                          backgroundClip: 'text',
                        }}
                      />
                    </motion.div>
                  </AnimatePresence>
                  {/* Floating particles */}
                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    {[...Array(15)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-2 h-2 rounded-full"
                        style={{
                          background: gradients[currentIndex],
                          left: `${Math.random() * 100}%`,
                          top: `${Math.random() * 100}%`,
                        }}
                        animate={{
                          y: [0, -40, 0],
                          opacity: [0, 1, 0],
                          scale: [0.5, 1.5, 0.5],
                        }}
                        transition={{
                          duration: 3 + Math.random() * 2,
                          repeat: Infinity,
                          delay: Math.random() * 2,
                        }}
                      />
                    ))}
                  </div>
                </div>
                {/* Progress Indicators */}
                <div className="flex justify-center items-center gap-2 sm:gap-4 mt-6 sm:mt-12 flex-wrap">
                  {texts.map((_, idx) => (
                    <motion.button
                      key={idx}
                      onClick={() => setCurrentIndex(idx)}
                      className={`relative w-3 h-3 sm:w-4 sm:h-4 rounded-full transition-all duration-300 ${
                        idx === currentIndex ? 'scale-125' : 'scale-100'
                      }`}
                      whileHover={{ scale: 1.3 }}
                      style={{
                        background: idx === currentIndex ? gradients[idx] : 'rgba(255,255,255,0.3)',
                        boxShadow: idx === currentIndex ? `0 0 20px ${gradients[idx].split(' ')[4]}` : 'none'
                      }}
                    >
                      {idx === currentIndex && (
                        <motion.div
                          className="absolute inset-0 rounded-full"
                          style={{
                            background: gradients[idx],
                          }}
                          animate={{
                            scale: [1, 1.5, 1],
                            opacity: [0.7, 0, 0.7],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                          }}
                        />
                      )}
                    </motion.button>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT MENU TEXT */}
            <div className="w-full md:w-1/2 flex flex-col justify-center items-start px-4 sm:px-8 md:px-16 gap-6 sm:gap-8 text-2xl sm:text-4xl md:text-5xl font-bold text-white relative z-10">
              <button
                onClick={onClose}
                className="absolute top-4 right-4 md:top-8 md:right-10 text-white text-2xl md:text-3xl hover:scale-110 transition-transform duration-200 hover:bg-white/10 rounded-full w-10 h-10 md:w-12 md:h-12 flex items-center justify-center"
              >
                ✕
              </button>
              {menuItems.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ 
                    opacity: 1, 
                    x: 0,
                    transition: { delay: 0.8 + i * 0.1, duration: 0.6, ease: "easeOut" }
                  }}
                  onClick={() => handleNavigate(item.path)}
                  className="cursor-pointer relative group perspective-1000"
                  style={{ perspective: "1000px" }}
                >
                  <motion.div
                    initial="initial"
                    whileHover="hover"
                    className="relative z-10 transform-style-preserve-3d"
                  >
                    <div className="relative z-20 inline-block transition-all duration-300 group-hover:text-cyan-200">
                      <Shuffle
                        text={item.label}
                        shuffleDirection="right"
                        duration={0.35}
                        animationMode="evenodd"
                        shuffleTimes={1}
                        ease="power3.out"
                        stagger={0.03}
                        threshold={0.1}
                        triggerOnce={false}
                        triggerOnHover={true}
                        respectReducedMotion={true}
                        tag="span"
                        textAlign="left"
                        className="text-white group-hover:text-cyan-200"
                        style={{
                          fontSize: 'inherit',
                          fontWeight: 'inherit',
                          fontFamily: 'inherit',
                          lineHeight: 'inherit'
                        }}
                      />
                    </div>
                    {/* Animated underline with current gradient */}
                    <motion.span 
                      className="absolute bottom-0 left-0 w-0 h-1"
                      initial={{ width: 0 }}
                      whileHover={{ width: "100%" }}
                      transition={{ duration: 0.4, ease: "easeOut" }}
                      style={{ background: gradients[currentIndex] }}
                    />
                  </motion.div>
                  {/* Background pulse effect with current gradient */}
                  <motion.div
                    className="absolute -inset-4 rounded-2xl"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileHover={{ 
                      opacity: 0.3, 
                      scale: 1.05 
                    }}
                    transition={{ duration: 0.4 }}
                    style={{ background: gradients[currentIndex] }}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}