import React, { useState, useEffect } from 'react';
import EmployerNavBar from '../components/NavBar';
import EmployerSideBar from '../components/SideBar';

const sampleCandidates = [
  {
    name: "Amina Ben Salah",
    title: "Frontend Developer",
    skills: ["React", "JavaScript", "CSS", "HTML"],
    experience: "Intermediate",
    location: "Tunis",
    bio: "Passionate about building beautiful and performant web apps.",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg"
  },
  {
    name: "Youssef Trabelsi",
    title: "Backend Engineer",
    skills: ["Node.js", "Express", "MongoDB", "Docker"],
    experience: "Experienced",
    location: "Sfax",
    bio: "Backend specialist with 5+ years in scalable APIs.",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    name: "Fatma Kefi",
    title: "UI/UX Designer",
    skills: ["Figma", "Sketch", "Adobe XD", "Design Systems"],
    experience: "Beginner",
    location: "Sousse",
    bio: "Creative designer focused on user-centric interfaces.",
    avatar: "https://randomuser.me/api/portraits/women/65.jpg"
  }
];

export default function EmployerCandidates() {
  const [candidates, setCandidates] = useState([]);

  useEffect(() => {
    setCandidates(sampleCandidates);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-cyan-900 p-2 sm:p-4">
      <EmployerNavBar />
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 flex">
        <EmployerSideBar />
        <main className="flex-1">
          <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-cyan-400/20">
            <h2 className="text-cyan-100 text-xl font-semibold">Candidates</h2>
            <p className="text-cyan-200/80 text-sm mt-2">Filter and review applicants from all your job postings.</p>
          </div>
          <div className="max-w-5xl mx-auto mt-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-cyan-200 mb-4 sm:mb-8 text-center">Candidate Feed</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {candidates.map((c, idx) => (
                <div key={idx} className="bg-white/5 rounded-xl sm:rounded-2xl border border-cyan-400/20 shadow-lg p-4 sm:p-6 flex flex-col items-center">
                  <img src={c.avatar} alt={c.name} className="w-16 h-16 sm:w-20 sm:h-20 rounded-full mb-3 sm:mb-4 border-4 border-cyan-400/30 object-cover" />
                  <h2 className="text-lg sm:text-xl font-semibold text-cyan-100 mb-1">{c.name}</h2>
                  <div className="text-cyan-300 font-medium mb-2 text-sm sm:text-base">{c.title}</div>
                  <div className="flex flex-wrap gap-2 mb-2 justify-center">
                    {c.skills.map(skill => (
                      <span key={skill} className="px-2 sm:px-3 py-1 bg-cyan-600/20 text-cyan-300 rounded-full text-xs border border-cyan-400/30">{skill}</span>
                    ))}
                  </div>
                  <div className="text-cyan-200 text-xs mb-2">{c.experience} • {c.location}</div>
                  <p className="text-cyan-100 text-xs sm:text-sm text-center mb-3">{c.bio}</p>
                  <button className="w-full sm:w-auto px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-gradient-to-r from-cyan-600 to-blue-600 text-white text-sm sm:text-base font-semibold hover:from-cyan-500 hover:to-blue-500 transition shadow-lg shadow-cyan-500/25">
                    View Profile
                  </button>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
