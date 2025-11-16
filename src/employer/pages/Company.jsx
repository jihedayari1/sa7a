import React, { useState } from 'react';

export default function EmployerCompanyPage() {
  const [companyName, setCompanyName] = useState('Acme Corp');
  const [description, setDescription] = useState('Leading tech company in Tunisia, focused on innovation and growth.');
  const [website, setWebsite] = useState('https://acme.tn');
  const [location, setLocation] = useState('Tunis');
  const [editing, setEditing] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setEditing(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-cyan-900 p-2 sm:p-4">
      <div className="max-w-3xl mx-auto bg-white/5 rounded-xl sm:rounded-2xl border border-cyan-400/20 shadow-lg p-4 sm:p-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-cyan-200 mb-4 sm:mb-6 text-center">Company Profile</h1>
        <form onSubmit={handleSave} className="space-y-4 sm:space-y-6">
          <div>
            <label className="block text-cyan-100 mb-1 sm:mb-2 text-sm sm:text-base">Company Name</label>
            <input
              type="text"
              value={companyName}
              onChange={e => setCompanyName(e.target.value)}
              disabled={!editing}
              className="w-full px-3 sm:px-4 py-2 rounded-xl bg-white/10 border border-cyan-400/30 text-cyan-100 text-sm sm:text-base"
            />
          </div>
          <div>
            <label className="block text-cyan-100 mb-1 sm:mb-2 text-sm sm:text-base">Description</label>
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              disabled={!editing}
              rows={3}
              className="w-full px-3 sm:px-4 py-2 rounded-xl bg-white/10 border border-cyan-400/30 text-cyan-100 text-sm sm:text-base"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <div>
              <label className="block text-cyan-100 mb-1 sm:mb-2 text-sm sm:text-base">Website</label>
              <input
                type="url"
                value={website}
                onChange={e => setWebsite(e.target.value)}
                disabled={!editing}
                className="w-full px-3 sm:px-4 py-2 rounded-xl bg-white/10 border border-cyan-400/30 text-cyan-100 text-sm sm:text-base"
              />
            </div>
            <div>
              <label className="block text-cyan-100 mb-1 sm:mb-2 text-sm sm:text-base">Location</label>
              <input
                type="text"
                value={location}
                onChange={e => setLocation(e.target.value)}
                disabled={!editing}
                className="w-full px-3 sm:px-4 py-2 rounded-xl bg-white/10 border border-cyan-400/30 text-cyan-100 text-sm sm:text-base"
              />
            </div>
          </div>
          <div className="flex flex-col sm:flex-row justify-end gap-2 sm:gap-3">
            {!editing ? (
              <button
                type="button"
                onClick={() => setEditing(true)}
                className="px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-gradient-to-r from-cyan-600 to-blue-600 text-white text-sm sm:text-base font-semibold hover:from-cyan-500 hover:to-blue-500 transition"
              >
                Edit
              </button>
            ) : (
              <button
                type="submit"
                className="px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-gradient-to-r from-green-600 to-cyan-600 text-white text-sm sm:text-base font-semibold hover:from-green-500 hover:to-cyan-500 transition"
              >
                Save
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
