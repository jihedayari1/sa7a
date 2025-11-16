import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import EmployerNavBar from '../components/NavBar';
import EmployerSideBar from '../components/SideBar';

const stats = [
  { label: 'Views (30d)', value: '12.4K', color: 'from-cyan-600 to-blue-600' },
  { label: 'Applications', value: '1,032', color: 'from-purple-600 to-pink-600' },
  { label: 'Interviews', value: '126', color: 'from-green-600 to-emerald-600' },
  { label: 'Offers', value: '42', color: 'from-amber-600 to-orange-600' },
];

export default function EmployerAnalytics() {
  const navigate = useNavigate();
  const location = useLocation();
  const links = [
    { to: '/employer/land', label: 'Dashboard' },
    { to: '/employer/jobs', label: 'Jobs' },
    { to: '/employer/post-job', label: 'Post Job' },
    { to: '/employer/applicants', label: 'Applicants' }, // requested
    { to: '/employer/candidates', label: 'Candidates' },
    { to: '/employer/analytics', label: 'Analytics' },   // requested
    { to: '/employer/company', label: 'Company' },
    { to: '/employer/settings', label: 'Settings' },
  ];
  const isActive = (to) => location.pathname === to;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-cyan-900">
      <div className="flex">
        <EmployerSideBar />
        <div className="flex-1">
          <EmployerNavBar />
          <div className="max-w-6xl mx-auto p-2 sm:p-4 flex flex-col gap-4 sm:gap-6">
            {/* Mobile nav pills */}
            <div className="lg:hidden mb-4 flex gap-2 overflow-x-auto pb-1">
              {links.map(l => (
                <button
                  key={l.to}
                  onClick={() => navigate(l.to)}
                  className={`px-3 py-1.5 rounded-full text-xs border transition
                    ${isActive(l.to)
                      ? 'bg-cyan-600/30 text-cyan-100 border-cyan-400/40'
                      : 'bg-white/5 text-cyan-200 border-cyan-400/20 hover:bg-white/10'}`}
                >
                  {l.label}
                </button>
              ))}
            </div>

            <header className="text-center">
              <h1 className="text-2xl sm:text-3xl font-bold text-cyan-200">Analytics</h1>
              <p className="text-cyan-100/80 text-sm sm:text-base mt-1">Track job performance and candidate funnel</p>
            </header>

            <section className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
              {stats.map(s => (
                <div key={s.label} className="bg-white/5 rounded-xl sm:rounded-2xl border border-cyan-400/20 p-3 sm:p-4 text-center">
                  <div className={`inline-block px-3 py-1 rounded-full text-white text-sm bg-gradient-to-r ${s.color}`}>{s.value}</div>
                  <div className="text-cyan-200 text-xs sm:text-sm mt-2">{s.label}</div>
                </div>
              ))}
            </section>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              <div className="bg-white/5 rounded-2xl border border-cyan-400/20 p-4 sm:p-6">
                <h2 className="text-cyan-100 font-semibold mb-3">Applications over time</h2>
                <div className="h-40 sm:h-56 bg-white/5 border border-cyan-400/10 rounded-lg flex items-center justify-center text-cyan-300/70">
                  [Line chart placeholder]
                </div>
              </div>
              <div className="bg-white/5 rounded-2xl border border-cyan-400/20 p-4 sm:p-6">
                <h2 className="text-cyan-100 font-semibold mb-3">Top job performance</h2>
                <ul className="space-y-2 text-sm">
                  {['React Developer', 'Backend Engineer', 'UI/UX Designer', 'Data Analyst'].map((title, i) => (
                    <li key={i} className="flex justify-between bg-white/5 rounded-lg px-3 py-2 border border-cyan-400/10">
                      <span className="text-cyan-100">{title}</span>
                      <span className="text-cyan-300">{Math.floor(100 + Math.random()*400)} apps</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
