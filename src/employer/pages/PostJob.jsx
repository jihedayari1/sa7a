import React, { useState } from 'react';

export default function EmployerPostJob() {
  const [job, setJob] = useState({
    title: '',
    location: '',
    type: 'Full Time',
    level: 'Intermediate',
    salary: '',
    description: ''
  });

  const onChange = (e) => setJob({ ...job, [e.target.name]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    console.log('Posting job:', job);
    alert('Job posted (demo)');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-cyan-900 p-2 sm:p-4">
      <div className="max-w-3xl mx-auto bg-white/5 rounded-xl sm:rounded-2xl border border-cyan-400/20 p-4 sm:p-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-cyan-200 mb-4 sm:mb-6 text-center">Post a Job</h1>
        <form onSubmit={submit} className="grid grid-cols-1 gap-3 sm:gap-4">
          <div>
            <label className="block text-cyan-100 text-sm mb-1">Job Title</label>
            <input name="title" value={job.title} onChange={onChange} className="w-full px-3 py-2 rounded-xl bg-white/10 border border-cyan-400/30 text-cyan-100" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-cyan-100 text-sm mb-1">Location</label>
              <input name="location" value={job.location} onChange={onChange} className="w-full px-3 py-2 rounded-xl bg-white/10 border border-cyan-400/30 text-cyan-100" />
            </div>
            <div>
              <label className="block text-cyan-100 text-sm mb-1">Type</label>
              <select name="type" value={job.type} onChange={onChange} className="w-full px-3 py-2 rounded-xl bg-white/10 border border-cyan-400/30 text-cyan-100">
                {['Full Time','Part Time','Contract','Internship'].map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-cyan-100 text-sm mb-1">Level</label>
              <select name="level" value={job.level} onChange={onChange} className="w-full px-3 py-2 rounded-xl bg-white/10 border border-cyan-400/30 text-cyan-100">
                {['Beginner','Intermediate','Experienced'].map(l => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-cyan-100 text-sm mb-1">Salary Range</label>
              <input name="salary" placeholder="$1,000 - $2,000" value={job.salary} onChange={onChange} className="w-full px-3 py-2 rounded-xl bg-white/10 border border-cyan-400/30 text-cyan-100" />
            </div>
          </div>
          <div>
            <label className="block text-cyan-100 text-sm mb-1">Description</label>
            <textarea name="description" rows={5} value={job.description} onChange={onChange} className="w-full px-3 py-2 rounded-xl bg-white/10 border border-cyan-400/30 text-cyan-100" />
          </div>
          <div className="flex justify-end">
            <button className="px-6 py-2.5 rounded-full bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-semibold hover:from-cyan-500 hover:to-blue-500 transition">Publish</button>
          </div>
        </form>
      </div>
    </div>
  );
}
