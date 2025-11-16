import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
const features = [
  { name: "Resume Optimization", desc: "Get instant feedback and suggestions to improve your resume." },
  { name: "Career Advice", desc: "Ask about career paths, skills, and growth opportunities." },
  { name: "Interview Simulation", desc: "Practice common interview questions and get AI feedback." },
  { name: "Body Language Analysis", desc: "Analyze your body language during mock interviews (video chat)." },
  { name: "Job Matching", desc: "Find jobs that match your skills and preferences." },
  { name: "Salary Negotiation", desc: "Get tips and scripts for negotiating your salary." },
  { name: "Work-Life Balance", desc: "Advice on managing stress and balancing work and life." },
  { name: "Remote Work Tips", desc: "Learn how to excel in remote or hybrid jobs." }
];

const sampleResponses = [
  "Let's optimize your resume! Upload it and I'll review for keywords and structure.",
  "Based on your interests, consider exploring roles in Tech & IT or Business Analysis.",
  "During interviews, maintain eye contact and avoid crossing your arms.",
  "For salary negotiation, research market rates and be confident in your value.",
  "Would you like to practice a mock interview now?",
  "Remember to tailor your resume for each job application.",
  "Remote work requires discipline. Set clear boundaries and regular breaks.",
  "Work-life balance is key. Schedule time for hobbies and relaxation."
];

export default function Assistant() {
  const [chat, setChat] = useState([
    { sender: "assistant", text: "Hello! I'm your AI Career Assistant. How can I help you today?" }
  ]);
  const [input, setInput] = useState('');
  const [videoActive, setVideoActive] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const location = useLocation();

  useEffect(() => {
    // Reset animation state when route changes
    setIsVisible(false);
    
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 50);

    return () => clearTimeout(timer);
  }, [location.pathname]);

  const handleSend = () => {
    if (!input.trim()) return;
    setChat([...chat, { sender: "user", text: input }]);
    setTimeout(() => {
      const response = sampleResponses[Math.floor(Math.random() * sampleResponses.length)];
      setChat(prev => [...prev, { sender: "assistant", text: response }]);
    }, 800);
    setInput('');
  };

  const handleVideoToggle = () => {
    setVideoActive(!videoActive);
  };

  return (
    <div className="max-w-3xl mx-auto py-6 px-2 sm:px-4">
      <h2 className={`
        text-xl sm:text-2xl font-bold text-cyan-300 mb-4 sm:mb-6 text-center
        transform transition-all duration-700 ease-out
        ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'}
      `}>
        AI Career Assistant
      </h2>
      
      {/* Features Grid */}
      <div className="mb-6 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-6">
        {features.map((f, index) => (
          <div 
            key={f.name} 
            className={`
              bg-white/5 rounded-lg sm:rounded-xl p-3 sm:p-4 border border-cyan-400/20 shadow-lg
              transform transition-all duration-700 ease-out
              ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'}
            `}
            style={{
              transitionDelay: `${index * 100}ms`
            }}
          >
            <div className="text-cyan-300 font-semibold mb-1 text-sm sm:text-base">{f.name}</div>
            <div className="text-cyan-100 text-xs sm:text-sm">{f.desc}</div>
          </div>
        ))}
      </div>
      
      {/* Chat Section */}
      <div className={`
        mb-6 bg-white/5 rounded-lg sm:rounded-xl p-4 sm:p-6 border border-cyan-400/20 shadow-lg
        transform transition-all duration-700 ease-out
        ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'}
      `} style={{ transitionDelay: '800ms' }}>
        <h3 className="text-cyan-300 font-semibold mb-3 sm:mb-4 text-base sm:text-lg">Chat with Assistant</h3>
        <div className="max-h-48 sm:max-h-64 overflow-y-auto mb-3 sm:mb-4 flex flex-col gap-2">
          {chat.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
              <div className={`px-3 py-2 rounded-full text-xs sm:text-sm max-w-[90%] ${
                msg.sender === "user"
                  ? "bg-gradient-to-r from-cyan-600 to-blue-600 text-white"
                  : "bg-white/10 text-cyan-100"
              }`}>
                {msg.text}
              </div>
            </div>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Type your question..."
            className="flex-1 px-3 py-2 rounded-full bg-white/10 text-cyan-100 border border-cyan-400/30 focus:outline-none focus:ring-2 focus:ring-cyan-400 text-xs sm:text-sm"
            onKeyDown={e => e.key === 'Enter' && handleSend()}
          />
          <button
            className="px-4 py-2 sm:px-6 sm:py-2 rounded-full bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-semibold hover:from-cyan-500 hover:to-blue-500 transition-all text-xs sm:text-sm"
            onClick={handleSend}
          >
            Send
          </button>
        </div>
      </div>
      
      {/* Video Chat Section */}
      <div className={`
        bg-white/5 rounded-lg sm:rounded-xl p-4 sm:p-6 border border-cyan-400/20 shadow-lg flex flex-col items-center
        transform transition-all duration-700 ease-out
        ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'}
      `} style={{ transitionDelay: '900ms' }}>
        <h3 className="text-cyan-300 font-semibold mb-3 sm:mb-4 text-base sm:text-lg">Body Language Analysis (Video Chat)</h3>
        {!videoActive ? (
          <button
            className="px-6 py-2 sm:px-8 sm:py-3 rounded-full bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-semibold hover:from-cyan-500 hover:to-blue-500 transition-all shadow-lg shadow-cyan-500/25 mb-3 sm:mb-4 text-xs sm:text-sm"
            onClick={handleVideoToggle}
          >
            Start Video Chat
          </button>
        ) : (
          <div className="w-full flex flex-col items-center">
            <div className="w-48 h-28 sm:w-64 sm:h-40 bg-black rounded-lg flex items-center justify-center mb-3 sm:mb-4">
              <span className="text-cyan-200 text-xs sm:text-base">[Video Stream Placeholder]</span>
            </div>
            <div className="text-cyan-100 text-xs sm:text-sm mb-2 text-center">
              AI will analyze your posture, eye contact, and gestures during the interview.
            </div>
            <button
              className="px-4 py-2 sm:px-6 sm:py-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold hover:from-blue-500 hover:to-cyan-500 transition-all shadow-lg shadow-cyan-500/25 text-xs sm:text-sm"
              onClick={handleVideoToggle}
            >
              End Video Chat
            </button>
          </div>
        )}
      </div>
    </div>
  );
}