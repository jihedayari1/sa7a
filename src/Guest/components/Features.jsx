import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaRobot, FaUserCheck, FaSearch, FaGlobe, FaShieldAlt, FaChartLine } from 'react-icons/fa';
import resumeAi from '../assets/airesumereviwer.png';
import interview from '../assets/jobmatcher.png';
import sec from '../assets/securityai.png'
import privacy from '../assets/privacy.png';
import { FaUserGraduate, FaChalkboardTeacher, FaBookOpen, FaUsers } from 'react-icons/fa';
import { FaReact, FaNodeJs, FaPython } from 'react-icons/fa';
import candidate from '../assets/seeker.png';
import { LayoutGrid, MonitorSmartphone, Users2 } from 'lucide-react';
import matching from '../assets/jobmatch.jpg';
import employer from '../assets/employer.jpg';
import analytics from '../assets/planing.png';
import footprint from '../assets/analyze.jpg';
import DomeGallery from '../animations/DomeGallery';
import ElectricBorder from '../animations/ElectricCard';
import ai from '../assets/ai.jpg';

const aiFeatures = [
  {
    icon: <FaRobot className="text-cyan-400 w-6 h-6" />,
    text: 'AI-powered resume analysis with contextual suggestions for Sub-Saharan Africa and MENA regions',
    bgColor: 'bg-cyan-500/20',
  },
  {
    icon: <FaUserCheck className="text-blue-400 w-6 h-6" />,
    text: 'Virtual interview simulations with personalized feedback on strengths and weaknesses',
    bgColor: 'bg-blue-500/20',
  },
  {
    icon: <FaGlobe className="text-purple-400 w-6 h-6" />,
    text: 'Region-specific job matching that understands local market dynamics and opportunities',
    bgColor: 'bg-purple-500/20',
  },
];

const coreModules = [
  {
    title: 'AI Resume Reviewer & Rewriter',
    description: 'Advanced NLP analysis that improves resumes with contextual awareness for regional job markets. Get actionable feedback on formatting, keywords, and impact.',
    icon: <FaRobot size={28} className="text-white" />,
    iconBg: 'bg-gradient-to-r from-cyan-500 to-blue-500',
    image: resumeAi,
  },
  {
    title: 'Virtual AI Interviewer & Profiler',
    description: 'Practice interviews with intelligent feedback. Identify your strengths and areas for improvement with personalized career insights.',
    icon: <FaUserCheck size={28} className="text-white" />,
    iconBg: 'bg-gradient-to-r from-blue-500 to-purple-500',
    image: interview,
  },
  
  {
    title: 'security AI',
    description: '"Your data is safe with us. Recrutopia uses advanced security to protect your information while tailoring job matches, resume improvements, and interview guidance specifically for you.',
    icon: <FaUserCheck size={28} className="text-white" />,
    iconBg: 'bg-gradient-to-r from-blue-500 to-purple-500',
    image: sec,
  },
   { title: 'AI-Powered Security for Your Career',
    description: 'Ethical AI practices with complete data privacy. Your information is secure and never shared without consent.',
    icon: <FaShieldAlt size={28} className="text-white" />,
    iconBg: 'bg-gradient-to-r from-orange-500 to-yellow-500',
    image: privacy,
  },
  
  
  {
    title: 'Career Insights Dashboard',
    description: 'Strategic career planning with data-driven insights. Track your progress and identify growth opportunities.',
    icon: <FaChartLine size={28} className="text-white" />,
    iconBg: 'bg-gradient-to-r from-red-500 to-orange-500',
    image: analytics,
  },
  {
    title: 'Privacy-First Platform',
    description: 'Ethical AI practices with complete data privacy. Your information is secure and never shared without consent.',
    icon: <FaShieldAlt size={28} className="text-white" />,
    iconBg: 'bg-gradient-to-r from-orange-500 to-yellow-500',
    image: ai,
  },
];

export default function Features({ id }) {
  const [showAll, setShowAll] = useState(false);
  const navigate = useNavigate();
  
  // Prepare images for DomeGallery
  const galleryImages = coreModules.map(module => ({
    src: module.image,
    alt: module.title
  }));
  
  return (
    <div id={id} className="py-12 px-2 sm:px-4 md:px-20 bg-gradient-to-b from-gray-900 to-cyan-900 text-center">
     
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-cyan-500">
          AI-Powered Career Platform for Emerging Regions
        </h2>
        <p className="mt-4 text-cyan-100 text-lg max-w-2xl mx-auto">
         Recrutopia promotes fairness and inclusivity in employment across Sub-Saharan Africa and MENA regions through ethical, contextualized AI.
        </p>
      </div>

      {/* DomeGallery for Core Modules */}
      <div className="mt-16 relative w-full" style={{ height: '600px' }}>
        <DomeGallery 
          images={galleryImages}
          fit={0.6}
          fitBasis="auto"
          minRadius={400}
          maxRadius={800}
          padFactor={0.2}
          overlayBlurColor="#060010"
          maxVerticalRotationDeg={8}
          dragSensitivity={25}
          enlargeTransitionMs={400}
          segments={30}
          dragDampening={2}
          openedImageWidth="500px"
          openedImageHeight="500px"
          imageBorderRadius="20px"
          openedImageBorderRadius="20px"
          grayscale={false}
        />
        {/* Overlay text for context */}
     
      </div>

      {/* Feature Cards - Responsive grid */}
      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
        {coreModules.map((module, idx) => (
          <div
            key={idx}
            className="bg-white/5 backdrop-blur-lg rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-6 border border-cyan-400/20 hover:border-cyan-300/40 transition-all duration-300 hover:scale-105 group flex flex-col items-center"
            style={{ minWidth: 0 }}
          >
            <div className={`w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 flex items-center justify-center rounded-full ${module.iconBg} shadow-lg shadow-cyan-500/25 mx-auto mb-3 sm:mb-4`}>
              {module.icon}
            </div>
            <h3 className="text-base sm:text-lg md:text-xl font-semibold text-cyan-100 mb-2 sm:mb-3">{module.title}</h3>
            <p className="text-cyan-200/80 text-xs sm:text-sm md:text-base leading-relaxed">{module.description}</p>
          </div>
        ))}
      </div>

      {/* Platform Overview */}
      <div className='mt-20'>
        <h3 className="text-2xl font-bold text-cyan-100 mb-4">Ready to Transform Your Career?</h3>
        <p className="text-cyan-200 mb-6 max-w-2xl mx-auto">
          Join thousands of job seekers across Sub-Saharan Africa and MENA regions who are using 
          AI to unlock better employment opportunities.
        </p>
     
      </div>

      {/* Job Seeker & Employer Cards - Responsive grid */}
      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 gap-4 sm:gap-6 max-w-4xl mx-auto">
        {/* Job Seeker Card */}
        <ElectricBorder color="#7df9ff" speed={1} chaos={0.6} thickness={2} style={{ borderRadius: 16 }}>
          <div className="relative rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl flex flex-col items-center">
            <img
              src={candidate}
              alt="Job Seeker"
              className="w-full h-40 sm:h-48 md:h-64 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-transparent to-transparent flex flex-col items-center justify-end text-white p-3 sm:p-6">
              <h2 className="text-lg sm:text-xl md:text-2xl font-bold mb-2 sm:mb-4 text-cyan-100">For Job Seekers</h2>
              <button
                onClick={() => navigate('/login')}
                className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white px-4 py-2 sm:px-6 sm:py-3 rounded-full font-semibold hover:from-cyan-500 cursor-pointer hover:to-blue-500 transition-all duration-300 shadow-lg shadow-cyan-500/25 text-xs sm:text-sm md:text-base"
              >
                Start Your Journey
              </button>
            </div>
          </div>
        </ElectricBorder>

        {/* Employer Card */}
        <ElectricBorder color="#a855f7" speed={1} chaos={0.6} thickness={2} style={{ borderRadius: 16 }}>
          <div className="relative rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl flex flex-col items-center">
            <img
              src={employer}
              alt="Employer"
              className="w-full h-40 sm:h-48 md:h-64 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-transparent to-transparent flex flex-col items-center justify-end text-white p-3 sm:p-6">
              <h2 className="text-lg sm:text-xl md:text-2xl font-bold mb-2 sm:mb-4 text-cyan-100">For Employers</h2>
              <button
                onClick={() => navigate('/login')}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 sm:px-6 sm:py-3 rounded-full font-semibold hover:from-purple-500 cursor-pointer hover:to-pink-500 transition-all duration-300 shadow-lg shadow-purple-500/25 text-xs sm:text-sm md:text-base"
              >
                Discover Talent
              </button>
            </div>
          </div>
        </ElectricBorder>
      </div>

      {/* Features Section */}
   

    
    
    </div>
  );
}