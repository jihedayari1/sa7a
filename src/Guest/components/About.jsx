import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function About() {
  const navigate = useNavigate();

  return (
    <section className="py-16 px-6 md:px-10 lg:px-16">
      <div className="max-w-6xl mx-auto text-center">
        <h1 className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-cyan-500">
          About Recrutopia
        </h1>
        <p className="mt-4 text-cyan-100/90 max-w-3xl mx-auto leading-relaxed">
          Recrutopia is an AI-powered career platform designed to promote fairness and inclusivity across
          Sub-Saharan Africa and MENA regions. We help candidates and employers connect through ethical,
          contextualized AI: resume enhancement, smart job matching, interview coaching, and digital footprint insights.
        </p>
      </div>

      <div className="mt-10 grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-cyan-400/20 hover:border-cyan-300/40 transition">
          <h3 className="text-cyan-100 font-semibold text-lg">Ethical AI</h3>
          <p className="text-cyan-200/80 mt-2 text-sm leading-relaxed">
            Privacy-first, bias-aware systems that elevate talent visibility while respecting data ownership.
          </p>
        </div>
        <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-cyan-400/20 hover:border-cyan-300/40 transition">
          <h3 className="text-cyan-100 font-semibold text-lg">Regional Context</h3>
          <p className="text-cyan-200/80 mt-2 text-sm leading-relaxed">
            Tailored suggestions for SSA and MENA job markets with local insights and market dynamics.
          </p>
        </div>
        <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-cyan-400/20 hover:border-cyan-300/40 transition">
          <h3 className="text-cyan-100 font-semibold text-lg">Career Growth</h3>
          <p className="text-cyan-200/80 mt-2 text-sm leading-relaxed">
            Actionable feedback, interview prep, and analytics to plan your next step with confidence.
          </p>
        </div>
      </div>

      <div className="mt-10 grid sm:grid-cols-3 gap-6 max-w-6xl mx-auto">
        <div className="rounded-2xl p-6 border border-cyan-400/20 bg-gradient-to-br from-cyan-500/10 to-blue-600/10 text-center">
          <div className="text-2xl font-bold text-cyan-200">25k+</div>
          <div className="text-cyan-300/80 text-sm">Jobs</div>
        </div>
        <div className="rounded-2xl p-6 border border-cyan-400/20 bg-gradient-to-br from-blue-500/10 to-purple-600/10 text-center">
          <div className="text-2xl font-bold text-cyan-200">10k+</div>
          <div className="text-cyan-300/80 text-sm">Candidates</div>
        </div>
        <div className="rounded-2xl p-6 border border-cyan-400/20 bg-gradient-to-br from-teal-500/10 to-cyan-600/10 text-center">
          <div className="text-2xl font-bold text-cyan-200">18k+</div>
          <div className="text-cyan-300/80 text-sm">Companies</div>
        </div>
      </div>

      <div className="mt-12 text-center">
        <button
          onClick={() => navigate('/login')}
          className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:from-cyan-500 hover:to-blue-500 transition-all duration-300 shadow-lg shadow-cyan-500/25 border border-cyan-400/30"
        >
          Get Started
        </button>
      </div>
    </section>
  );
}
