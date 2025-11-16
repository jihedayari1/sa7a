// components/settings/ProfileSettings.js
import React, { useState } from "react";

export default function ProfileSettings({ isVisible, toast }) {
  const [avatar, setAvatar] = useState(null);
  const [fullName, setFullName] = useState("Oussama");
  const [jobTitle, setJobTitle] = useState("Software Engineer");
  const [email, setEmail] = useState("oussama@example.com");
  const [username, setUsername] = useState("oussama");
  const [phone, setPhone] = useState("+216 00 000 000");
  const [linkedin, setLinkedin] = useState("");
  const [github, setGithub] = useState("");
  const [portfolio, setPortfolio] = useState("");

  const handleAvatarChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setAvatar(URL.createObjectURL(e.target.files[0]));
      toast("Avatar updated!");
    }
  };

  return (
    <section className={`
      w-full bg-white/5 backdrop-blur-lg rounded-2xl border border-cyan-400/20 p-5 sm:p-6
      transform transition-all duration-700 ease-out
      ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'}
    `}>
      <h3 className="text-cyan-100 text-xl font-semibold mb-4">Profile Settings</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Avatar + Resume */}
        <div className="space-y-6">
          <div>
            <label className="block text-cyan-200 text-sm mb-2">Photo</label>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 text-white font-bold text-2xl flex items-center justify-center overflow-hidden">
                {avatar ? (
                  <img src={avatar} alt="avatar" className="w-full h-full object-cover" />
                ) : (
                  fullName[0]?.toUpperCase()
                )}
              </div>
              <input
                type="file"
                accept="image/*"
                onChange={handleAvatarChange}
                className="text-cyan-200 file:bg-cyan-600 file:text-white file:rounded-full file:px-4 file:py-2 file:border-none file:cursor-pointer"
              />
            </div>
          </div>
          <div>
            <label className="block text-cyan-200 text-sm mb-2">Resume</label>
            <div className="flex items-center gap-3">
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                className="text-cyan-200 file:bg-cyan-600 file:text-white file:rounded-full file:px-4 file:py-2 file:border-none file:cursor-pointer"
              />
              <button
                type="button"
                onClick={() => toast("Syncing AI-generated resume...")}
                className="px-4 py-2 rounded-full text-sm text-white bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 transition"
              >
                Sync AI Resume
              </button>
            </div>
          </div>
        </div>
        {/* Profile fields */}
        <div className="grid grid-cols-1 gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-cyan-200 text-sm mb-2">Full name</label>
              <input
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full p-3 bg-white/10 border border-cyan-400/20 rounded-xl text-cyan-100 focus:outline-none focus:border-cyan-400"
              />
            </div>
            <div>
              <label className="block text-cyan-200 text-sm mb-2">Job title</label>
              <input
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                className="w-full p-3 bg-white/10 border border-cyan-400/20 rounded-xl text-cyan-100 focus:outline-none focus:border-cyan-400"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-cyan-200 text-sm mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-3 bg-white/10 border border-cyan-400/20 rounded-xl text-cyan-100 focus:outline-none focus:border-cyan-400"
              />
            </div>
            <div>
              <label className="block text-cyan-200 text-sm mb-2">Username</label>
              <input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full p-3 bg-white/10 border border-cyan-400/20 rounded-xl text-cyan-100 focus:outline-none focus:border-cyan-400"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-cyan-200 text-sm mb-2">Phone</label>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full p-3 bg-white/10 border border-cyan-400/20 rounded-xl text-cyan-100 focus:outline-none focus:border-cyan-400"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-cyan-200 text-sm mb-2">LinkedIn</label>
                <input
                  value={linkedin}
                  onChange={(e) => setLinkedin(e.target.value)}
                  placeholder="https://linkedin.com/in/..."
                  className="w-full p-3 bg-white/10 border border-cyan-400/20 rounded-xl text-cyan-100"
                />
              </div>
              <div>
                <label className="block text-cyan-200 text-sm mb-2">GitHub</label>
                <input
                  value={github}
                  onChange={(e) => setGithub(e.target.value)}
                  placeholder="https://github.com/..."
                  className="w-full p-3 bg-white/10 border border-cyan-400/20 rounded-xl text-cyan-100"
                />
              </div>
              <div>
                <label className="block text-cyan-200 text-sm mb-2">Portfolio</label>
                <input
                  value={portfolio}
                  onChange={(e) => setPortfolio(e.target.value)}
                  placeholder="https://your.site"
                  className="w-full p-3 bg-white/10 border border-cyan-400/20 rounded-xl text-cyan-100"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}