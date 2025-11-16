import React, { useState } from 'react';
import EmployerNavBar from '../components/NavBar';
import EmployerSideBar from '../components/SideBar';
import EmployerSettings from '../components/Settings';

export default function EmployerSettingsPage() {
  const [tab, setTab] = useState('security');

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-cyan-900 p-2 sm:p-4">
      <EmployerNavBar />
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-4 sm:gap-6">
        <aside className="bg-white/5 rounded-xl sm:rounded-2xl border border-cyan-400/20 p-3 sm:p-4">
          <EmployerSideBar />
        </aside>
        <main className="bg-white/5 rounded-xl sm:rounded-2xl border border-cyan-400/20 p-4 sm:p-6">
          <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-cyan-400/20">
            <h2 className="text-cyan-100 text-xl font-semibold">Settings</h2>
            <div className="mt-4 grid md:grid-cols-2 gap-4">
              <div className="rounded-xl p-4 border border-cyan-400/20 bg-white/5">
                <div className="text-cyan-200 text-sm mb-2">Company Profile</div>
                <button className="px-3 py-2 rounded-full bg-cyan-600 text-white text-sm hover:bg-cyan-500">
                  Edit
                </button>
              </div>
              <div className="rounded-xl p-4 border border-cyan-400/20 bg-white/5">
                <div className="text-cyan-200 text-sm mb-2">Billing & Plan</div>
                <button className="px-3 py-2 rounded-full bg-cyan-600 text-white text-sm hover:bg-cyan-500">
                  Manage
                </button>
              </div>
            </div>
            <div className="flex gap-3 flex-wrap mt-6">
              {['profile', 'security'].map(t => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                    tab === t
                      ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white'
                      : 'bg-white/10 text-cyan-100 border border-cyan-400/20 hover:bg-white/15'
                  }`}
                >
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </button>
              ))}
            </div>
            <EmployerSettings activeTab={tab} />
          </div>
        </main>
      </div>
    </div>
  );
}
