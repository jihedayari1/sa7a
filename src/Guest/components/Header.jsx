import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import NavBar from './NavBar';
import headerImage from '../assets/upscalemedia-transformed.png';
import aiBackground from '../assets/aiface.png';
import { useNavigate } from 'react-router-dom';
import LiquidEther from '../animations/LiquidEther';

export default function Header() {
  const navigate = useNavigate();
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const texts = [
    "Welcome to Recrutopia where your career takes flight",
    "Land the job you deserve with AI-powered guidance",
    "From skills to success in one seamless experience",
    "Opportunities tailored to your talents",
    "Practice interviews improve endlessly impress effortlessly",
    "Transform your resume into a job-winning story",
    "Step into your dream career with confidence",
    "Your future starts here and now",
    "Find the jobs made just for you",
    "Recrutopia turns potential into achievement",
    "Every application smarter every interview stronger",
    "Seize your next big opportunity with ease",
    "Grow faster succeed smarter shine brighter"
  ];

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
    "linear-gradient(135deg, #ff00ff 0%, #00ffff 50%, #ffff00 100%)",
    "linear-gradient(135deg, #00ff87 0%, #0061ff 50%, #ff0080 100%)",
    "linear-gradient(135deg, #667eea 0%, #f093fb 50%, #f5576c 100%)",
    "linear-gradient(135deg, #4facfe 0%, #00f2fe 50%, #a8ff78 100%)"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
     
      setTimeout(() => {
        setCurrentTextIndex((prev) => (prev + 1) % texts.length);
        setIsAnimating(false);
      }, 1000); 
    }, 3000); 

    return () => clearInterval(interval);
  }, [texts.length]);

  const scrollToNextSection = () => {
    const nextSection = document.getElementById('next-section');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Text carousel animation variants with proper timing
  const textCarouselVariants = {
    enter: { 
      y: 60, 
      opacity: 0,
      scale: 0.9,
      filter: "blur(10px)",
      transition: { 
        duration: 0.5, 
        ease: "easeOut" 
      }
    },
    center: { 
      y: 0, 
      opacity: 1,
      scale: 1,
      filter: "blur(0px)",
      transition: { 
        duration: 0.5, 
        ease: "easeOut" 
      }
    },
    exit: { 
      y: -60, 
      opacity: 0,
      scale: 1.1,
      filter: "blur(10px)",
      transition: { 
        duration: 0.5, 
        ease: "easeIn" 
      }
    }
  };

  const handleManualTextChange = (index) => {
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentTextIndex(index);
      setIsAnimating(false);
    }, 500);
  };

  return (
    <div className="bg-gray-900">
      <header className="min-h-[98vh] rounded-b-[50%_7%] w-full relative overflow-hidden flex flex-col">
        
        {/* AI Background Image - Animated */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center opacity-50"
          style={{
            backgroundImage: `url(${aiBackground})`,
            animation: 'aiBackgroundMove 20s ease-in-out infinite'
          }}
        ></div>

        {/* LiquidEther fluid effect */}
        <div className="absolute inset-0 z-[1] opacity-60">
          <LiquidEther
            mouseForce={20}
            cursorSize={100}
            isViscous={false}
            resolution={0.5}
            colors={['#00ffff', '#22d3ee', '#06b6d4', '#0ea5e9']}
            autoDemo={true}
            autoSpeed={0.5}
            autoIntensity={2.2}
            takeoverDuration={0.25}
            autoResumeDelay={1000}
            autoRampDuration={0.6}
          />
        </div>

        {/* Gradient overlay for better text contrast */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900/60 via-blue-900/40 to-cyan-900/60 z-[2]"></div>

        {/* Content layer */}
        <div className="absolute inset-0 overflow-hidden z-[3]">
          {/* Large screens: keep existing layout */}
          <div className="hidden lg:flex justify-center items-center pt-8 relative z-10">
            <img 
              src={headerImage} 
              alt="Career Illustration" 
              className="
                w-120 h-80
                object-contain rounded-lg
                -translate-x-150 translate-y-123
                drop-shadow-[0_0_20px_rgba(34,211,238,0.4)] hover:drop-shadow-[0_0_30px_rgba(56,189,248,0.6)] transition-all duration-700
              "
            />
          </div>

          {/* Small/Medium screens: show image above text, centered, smaller */}
          <div className="flex flex-col items-center justify-center flex-1 px-2 sm:px-4 md:px-8 relative z-10 -translate-y-8 sm:-translate-y-12 md:-translate-y-20">
            <div className="flex lg:hidden justify-center items-center w-full mb-4 mt-6">
              <img
                src={headerImage}
                alt="Career Illustration"
                className="
                  w-32 h-20 sm:w-48 sm:h-32 md:w-64 md:h-40
                  object-contain rounded-lg
                  drop-shadow-[0_0_12px_rgba(34,211,238,0.3)] transition-all duration-700
                "
              />
            </div>

            {/* Main Text Carousel */}
            <div className="relative h-48 sm:h-40 md:h-48 lg:h-56 flex items-center justify-center mb-4 sm:mb-6">
              <AnimatePresence mode="wait">
                {!isAnimating && (
                  <motion.div
                    key={`header-text-${currentTextIndex}`}
                    variants={textCarouselVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="text-center relative z-20 px-2 sm:px-4"
                  >
                    <h1 
                      className="
                        text-2xl sm:text-3xl md:text-4xl lg:text-6xl
                        font-black leading-tight tracking-tight
                        max-w-xs sm:max-w-lg md:max-w-2xl mx-auto
                      "
                      style={{
                        background: gradients[currentTextIndex],
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                        textShadow: '0 0 30px rgba(255,255,255,0.3)',
                        lineHeight: '1.2'
                      }}
                    >
                      {texts[currentTextIndex]}
                    </h1>
                    
                    {/* Glow effect */}
                    <div 
                      className="absolute inset-0 blur-xl opacity-50 z-[-1]"
                      style={{
                        background: gradients[currentTextIndex],
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                      }}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
              
              {/* Floating particles that match gradient */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[...Array(12)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full"
                    style={{
                      background: gradients[currentTextIndex],
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                    }}
                    animate={{
                      y: [0, -30, 0],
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

            {/* Subtitle */}
            <motion.p 
              className="
                text-cyan-100 text-opacity-90 text-center
                mb-4 sm:mb-8
                text-xs sm:text-base md:text-lg lg:text-xl
                font-light tracking-wide drop-shadow-[0_0_8px_rgba(34,211,238,0.3)]
                max-w-xs sm:max-w-xl md:max-w-2xl lg:max-w-3xl mx-auto
              "
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              Connecting Talent with Opportunity: Your Gateway to Career Success
            </motion.p>

            {/* Stats cards */}
            <motion.div 
              className="
                flex flex-row justify-center items-center
                gap-2 sm:gap-6 md:gap-8 mb-6 sm:mb-12
                flex-wrap
              "
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
            >
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-3 sm:p-4 border border-cyan-400/30 text-center min-w-[70px] sm:min-w-20 sm:min-w-24 mb-2 sm:mb-0">
                <div className="text-base sm:text-lg md:text-2xl font-bold text-cyan-300">50K+</div>
                <div className="text-xs sm:text-sm text-cyan-100/80">Jobs Found</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-3 sm:p-4 border border-blue-400/30 text-center min-w-[70px] sm:min-w-20 sm:min-w-24 mb-2 sm:mb-0">
                <div className="text-base sm:text-lg md:text-2xl font-bold text-blue-300">95%</div>
                <div className="text-xs sm:text-sm text-blue-100/80">Success Rate</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-3 sm:p-4 border border-purple-400/30 text-center min-w-[70px] sm:min-w-20 sm:min-w-24">
                <div className="text-base sm:text-lg md:text-2xl font-bold text-purple-300">10K+</div>
                <div className="text-xs sm:text-sm text-purple-100/80">Happy Users</div>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 sm:gap-6 w-full justify-center items-center"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.8 }}
            >
              <motion.button
                className="px-6 py-3 sm:px-8 sm:py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-full cursor-pointer font-semibold hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300 text-sm sm:text-base w-full sm:w-auto"
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 10px 30px -10px rgba(6, 182, 212, 0.5)"
                }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/register')}
              >
                Get Started Free
              </motion.button>
              <motion.button
                className="px-6 py-3 sm:px-8 sm:py-3 cursor-pointer bg-white/10 backdrop-blur-sm text-white rounded-full font-semibold border border-white/20 hover:bg-white/20 transition-all duration-300 text-sm sm:text-base w-full sm:w-auto"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/how-it-works')}
              >
                How It Works
              </motion.button>
            </motion.div>
          </div>
        </div>

        {/* Scroll Down Arrow */}
        <div className="absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2 z-[4]">
          <motion.button
            onClick={scrollToNextSection}
            className="group cursor-pointer flex flex-col items-center text-cyan-300 hover:text-cyan-200 transition-all duration-300"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
          >
            <span className="text-sm mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              Explore More
            </span>
            <div className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 backdrop-blur-sm rounded-full p-3 border border-cyan-400/30 hover:border-cyan-300/50 hover:scale-110 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-cyan-500/20">
              <svg 
                className="w-6 h-6 animate-bounce" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M19 14l-7 7m0 0l-7-7m7 7V3" 
                />
              </svg>
            </div>
          </motion.button>
        </div>

        {/* Custom animations */}
        <style jsx>{`
          @keyframes aiBackgroundMove {
            0%, 100% { 
              transform: scale(1) translateX(0) translateY(0);
            }
            25% { 
              transform: scale(1.05) translateX(-2%) translateY(2%);
            }
            50% { 
              transform: scale(1.08) translateX(2%) translateY(-2%);
            }
            75% { 
              transform: scale(1.05) translateX(-1%) translateY(1%);
            }
          }
        `}</style>
      </header>
    </div>
  );
}