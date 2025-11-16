import React from 'react';
import { useNavigate } from 'react-router-dom';
import EmployerNavBar from '../components/NavBar';
import EmployerSideBar from '../components/SideBar';

export default function EmployerLanding() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-cyan-900 p-2 sm:p-4">
      <EmployerNavBar />
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 flex">
        <EmployerSideBar />
        <main className="flex-1">
          <div className="max-w-5xl mx-auto flex flex-col gap-6 sm:gap-8">
            <div className="bg-white/5 rounded-xl sm:rounded-2xl border border-cyan-400/20 shadow-lg p-4 sm:p-8 text-center">
              <h1 className="text-2xl sm:text-3xl font-bold text-cyan-200 mb-2">
                Welcome, Employer!
              </h1>
              <p className="text-cyan-100 text-base sm:text-lg mb-3 sm:mb-4">
                Manage your company, post jobs, and discover top talent.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mt-4 sm:mt-6">
                <button
                  onClick={() => navigate('/employer/jobs')}
                  className="px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-gradient-to-r from-cyan-600 to-blue-600 text-white text-sm sm:text-base font-semibold hover:from-cyan-500 hover:to-blue-500 transition"
                >
                  View Jobs
                </button>
                <button
                  onClick={() => navigate('/employer/candidates')}
                  className="px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-white text-sm sm:text-base font-semibold hover:from-purple-500 hover:to-pink-500 transition"
                >
                  View Candidates
                </button>
                <button
                  onClick={() => navigate('/employer/company')}
                  className="px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-gradient-to-r from-green-600 to-cyan-600 text-white text-sm sm:text-base font-semibold hover:from-green-500 hover:to-cyan-500 transition"
                >
                  Company Page
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              <div className="bg-white/5 rounded-xl sm:rounded-2xl border border-cyan-400/20 shadow-lg p-4 sm:p-6">
                <h2 className="text-lg sm:text-xl font-semibold text-cyan-100 mb-2">
                  Recent Activity
                </h2>
                <ul className="text-cyan-200 text-sm space-y-2">
                  <li>• 3 new candidates applied for "React Developer"</li>
                  <li>• Job "Backend Engineer" received 12 views</li>
                  <li>• Company profile updated yesterday</li>
                  <li>• Subscription renewed</li>
                </ul>
              </div>
              <div className="bg-white/5 rounded-xl sm:rounded-2xl border border-cyan-400/20 shadow-lg p-4 sm:p-6">
                <h2 className="text-lg sm:text-xl font-semibold text-cyan-100 mb-2">
                  Quick Stats
                </h2>
                <div className="flex flex-wrap gap-3 sm:gap-4">
                  <div className="bg-cyan-600/20 text-cyan-300 px-3 sm:px-4 py-2 rounded-xl font-bold text-base sm:text-lg border border-cyan-400/30">
                    12 Jobs Posted
                  </div>
                  <div className="bg-purple-600/20 text-purple-300 px-3 sm:px-4 py-2 rounded-xl font-bold text-base sm:text-lg border border-purple-400/30">
                    34 Candidates
                  </div>
                  <div className="bg-green-600/20 text-green-300 px-3 sm:px-4 py-2 rounded-xl font-bold text-base sm:text-lg border border-green-400/30">
                    98 Applications
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
