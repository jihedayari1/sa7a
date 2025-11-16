import React, { useState } from 'react';
import EmployerNavBar from '../components/NavBar';
import EmployerSideBar from '../components/SideBar';

const sampleApplicants = [
  { name: 'Amina Ben Salah', title: 'Frontend Developer', match: 88, status: 'New', location: 'Tunis' },
  { name: 'Youssef Trabelsi', title: 'Backend Engineer', match: 73, status: 'Interview', location: 'Sfax' },
  { name: 'Fatma Kefi', title: 'UI/UX Designer', match: 65, status: 'Reviewed', location: 'Sousse' },
  { name: 'Karim Haddad', title: 'Data Analyst', match: 91, status: 'New', location: 'Tunis' },
];

export default function EmployerApplicants() {
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('All');
  const filtered = sampleApplicants.filter(a => 
    (status === 'All' || a.status === status) && 
    (a.name.toLowerCase().includes(q.toLowerCase()) || a.title.toLowerCase().includes(q.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-cyan-900">
      <div className="flex">
        <EmployerSideBar />
        <div className="flex-1">
          <EmployerNavBar />
          <div className="max-w-6xl mx-auto p-2 sm:p-4 flex flex-col gap-4 sm:gap-6">
            <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-cyan-200">Applicants</h1>
                <p className="text-cyan-100/80 text-sm sm:text-base">Manage applications for your jobs</p>
              </div>
              <div className="flex w-full sm:w-auto flex-col sm:flex-row gap-2">
                <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search by name or title..." className="w-full sm:w-64 px-3 py-2 rounded-full bg-white/10 border border-cyan-400/30 text-cyan-100" />
                <select value={status} onChange={e => setStatus(e.target.value)} className="px-3 py-2 rounded-full bg-white/10 border border-cyan-400/30 text-cyan-100">
                  {['All','New','Reviewed','Interview'].map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </header>

            <section className="grid grid-cols-1 gap-3 sm:gap-4">
              {filtered.map((a, i) => (
                <div key={i} className="bg-white/5 rounded-xl sm:rounded-2xl border border-cyan-400/20 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <div className="text-cyan-100 font-semibold">{a.name}</div>
                    <div className="text-cyan-200 text-sm">{a.title} • {a.location}</div>
                    <div className="mt-1 text-xs">
                      <span className="px-2 py-1 rounded-full bg-cyan-600/20 text-cyan-300 border border-cyan-400/30">Match {a.match}%</span>
                      <span className={`ml-2 px-2 py-1 rounded-full border ${a.status === 'New' ? 'bg-green-500/15 text-green-300 border-green-400/30' : a.status === 'Interview' ? 'bg-amber-500/15 text-amber-300 border-amber-400/30' : 'bg-blue-500/15 text-blue-300 border-blue-400/30'}`}>
                        {a.status}
                      </span>
                    </div>
                  </div>
                  <div className="mt-3 sm:mt-0 flex gap-2">
                    <button className="px-4 py-2 rounded-full bg-white/10 border border-cyan-400/30 text-cyan-100 hover:bg-white/15">View CV</button>
                    <button className="px-4 py-2 rounded-full bg-gradient-to-r from-cyan-600 to-blue-600 text-white">Invite</button>
                  </div>
                </div>
              ))}
              {filtered.length === 0 && (
                <div className="text-center text-cyan-200 py-10">No applicants found.</div>
              )}
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
