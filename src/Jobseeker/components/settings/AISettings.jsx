// components/settings/AISettings.js
import React, { useState } from "react";

export default function AISettings({ isVisible, toast }) {
  const [aiTone, setAiTone] = useState("professional");
  const [recoFocus, setRecoFocus] = useState({
    salary: true,
    growth: true,
    culture: false,
    remote: true
  });
  const [aiPrivacy, setAiPrivacy] = useState(true);
  const [careerGoal, setCareerGoal] = useState("short");
  const [prefIndustries, setPrefIndustries] = useState("Software, FinTech");
  const [prefRoles, setPrefRoles] = useState("Frontend Engineer, Fullstack");

  return (
    <section className={`
      w-full bg-white/5 backdrop-blur-lg rounded-2xl border border-cyan-400/20 p-5 sm:p-6
      transform transition-all duration-700 ease-out
      ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'}
    `}>
      <h3 className="text-cyan-100 text-xl font-semibold mb-4">AI Assistant Preferences</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-cyan-200 text-sm mb-2">AI tone</label>
            <select
              value={aiTone}
              onChange={(e) => setAiTone(e.target.value)}
              className="w-full p-3 bg-white/10 border border-cyan-400/20 rounded-xl text-cyan-100"
            >
              <option value="professional">Professional</option>
              <option value="friendly">Friendly</option>
              <option value="minimal">Minimal</option>
            </select>
          </div>
          <div>
            <div className="text-cyan-200 text-sm mb-2">Recommendation focus</div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              {Object.entries(recoFocus).map(([k, v]) => (
                <label key={k} className="flex items-center gap-2 text-cyan-100">
                  <input
                    type="checkbox"
                    checked={v}
                    onChange={() => setRecoFocus((prev) => ({ ...prev, [k]: !prev[k] }))}
                    className="form-checkbox h-4 w-4 text-cyan-500"
                  />
                  {k === "salary" && "Salary"}
                  {k === "growth" && "Growth"}
                  {k === "culture" && "Culture fit"}
                  {k === "remote" && "Remote"}
                </label>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between bg-white/5 border border-cyan-400/20 rounded-xl p-3">
            <div>
              <div className="text-cyan-100 font-medium">Use my resume/history</div>
              <div className="text-cyan-200/80 text-sm">Allow AI to use your data for better matches</div>
            </div>
            <button
              type="button"
              onClick={() => setAiPrivacy((v) => !v)}
              className={`w-12 h-6 rounded-full transition-colors ${aiPrivacy ? "bg-cyan-500" : "bg-gray-600"}`}
            >
              <span className={`block w-5 h-5 bg-white rounded-full transform transition-transform ${aiPrivacy ? "translate-x-6" : "translate-x-1"} mt-[2px]`} />
            </button>
          </div>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-cyan-200 text-sm mb-2">Career goals</label>
            <select
              value={careerGoal}
              onChange={(e) => setCareerGoal(e.target.value)}
              className="w-full p-3 bg-white/10 border border-cyan-400/20 rounded-xl text-cyan-100"
            >
              <option value="short">Short-term growth</option>
              <option value="long">Long-term leadership</option>
            </select>
          </div>
          <div>
            <label className="block text-cyan-200 text-sm mb-2">Preferred industries</label>
            <input
              value={prefIndustries}
              onChange={(e) => setPrefIndustries(e.target.value)}
              placeholder="e.g., Software, FinTech"
              className="w-full p-3 bg-white/10 border border-cyan-400/20 rounded-xl text-cyan-100"
            />
          </div>
          <div>
            <label className="block text-cyan-200 text-sm mb-2">Preferred roles</label>
            <input
              value={prefRoles}
              onChange={(e) => setPrefRoles(e.target.value)}
              placeholder="e.g., Frontend Engineer, Fullstack"
              className="w-full p-3 bg-white/10 border border-cyan-400/20 rounded-xl text-cyan-100"
            />
          </div>
        </div>
      </div>
    </section>
  );
}