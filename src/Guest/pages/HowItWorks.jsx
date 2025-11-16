import React from 'react';
import { useNavigate } from 'react-router-dom';
import NavBar from '../components/NavBar';
import Footer from '../components/Footer';
import { FaUserTie, FaSearch, FaRobot, FaComments, FaFileAlt, FaCheckCircle } from 'react-icons/fa';

export default function HowItWorks() {
  const navigate = useNavigate();

  const steps = [
    {
      title: '1) Get Started',
      desc: 'Pick your journey: browse jobs manually or let our AI guide you.',
      icon: <FaUserTie className="w-6 h-6 text-cyan-300" />,
      action: () => navigate('/login'),
      actionLabel: 'Choose Your Path',
    },
    {
      title: '2) Discover Jobs',
      desc: 'Use powerful filters by location, salary, type, level and category.',
      icon: <FaSearch className="w-6 h-6 text-cyan-300" />,
      action: () => navigate('/login'),
      actionLabel: 'Open Job Finder',
    },
    {
      title: '3) AI Assistant',
      desc: 'Chat with the AI to get tailored recommendations and career advice.',
      icon: <FaRobot className="w-6 h-6 text-cyan-300" />,
      action: () => navigate('/login'),
      actionLabel: 'Launch AI Assistant',
    },
    {
      title: '4) Practice Interviews',
      desc: 'Run mock interviews and improve with instant feedback.',
      icon: <FaComments className="w-6 h-6 text-cyan-300" />,
      action: () => navigate('/login'),
      actionLabel: 'Start Mock Interview',
    },
    {
      title: '5) Optimize Resume',
      desc: 'Upload your resume for AI review or generate a new one via guided Q&A.',
      icon: <FaFileAlt className="w-6 h-6 text-cyan-300" />,
      action: () => navigate('/login'),
      actionLabel: 'Improve Resume',
    },
    {
      title: '6) Apply & Track',
      desc: 'Apply with confidence and track your progress across roles and companies.',
      icon: <FaCheckCircle className="w-6 h-6 text-cyan-300" />,
      action: () => navigate('/login'),
      actionLabel: 'Start Applying',
    },
  ];

  return (
    <div className="bg-gray-900 min-h-screen flex flex-col">
      <NavBar />
      <main className="flex-1">
      
        <section className="px-4 py-12 md:py-16">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-cyan-500">
              How Recrutopia Works
            </h1>
            <p className="mt-4 text-cyan-100/90">
              Your AI-powered career co-pilot: discover jobs, prepare smarter, and apply with confidence.
            </p>
          </div>
        </section>

       
        <section className="px-4 pb-14">
          <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {steps.map((s, i) => (
              <div
                key={i}
                className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-cyan-400/20 hover:border-cyan-300/40 transition-all duration-300 hover:scale-[1.02] flex flex-col"
              >
                <div className="w-12 h-12 rounded-full bg-cyan-500/20 border border-cyan-400/30 flex items-center justify-center mb-4">
                  {s.icon}
                </div>
                <h3 className="text-cyan-100 text-lg font-semibold">{s.title}</h3>
                <p className="text-cyan-200/80 mt-2 flex-1">{s.desc}</p>
                <button
                  onClick={s.action}
                  className="mt-5 px-6 py-2 rounded-full font-semibold bg-gradient-to-r from-cyan-600 to-blue-600 text-white hover:from-cyan-500 hover:to-blue-500 transition shadow-lg shadow-cyan-500/20"
                >
                  {s.actionLabel}
                </button>
              </div>
            ))}
          </div>
        </section>

   
      
      </main>
      <Footer />
    </div>
  );
}
