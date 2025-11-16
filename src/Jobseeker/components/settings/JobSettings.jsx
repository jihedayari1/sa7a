// components/settings/JobSettings.js
import React, { useState } from "react";

export default function JobSettings({ isVisible, toast }) {
  const [desiredSalaryMin, setDesiredSalaryMin] = useState("1000");
  const [desiredSalaryMax, setDesiredSalaryMax] = useState("2500");
  const [workMode, setWorkMode] = useState("remote");
  const [locations, setLocations] = useState("Tunis, Remote");
  const [availability, setAvailability] = useState("immediate");
  const [employmentTypes, setEmploymentTypes] = useState({
    fulltime: true,
    parttime: false,
    internship: false,
    freelance: false
  });

  return (
    <section className={`
      w-full bg-white/5 backdrop-blur-lg rounded-2xl border border-cyan-400/20 p-5 sm:p-6
      transform transition-all duration-700 ease-out
      ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'}
    `}>
      <h3 className="text-cyan-100 text-xl font-semibold mb-4">Job Preferences</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-cyan-200 text-sm mb-2">Desired salary range (USD/mo)</label>
            <div className="grid grid-cols-2 gap-3">
              <input
                value={desiredSalaryMin}
                onChange={(e) => setDesiredSalaryMin(e.target.value)}
                className="p-3 bg-white/10 border border-cyan-400/20 rounded-xl text-cyan-100"
                placeholder="Min"
              />
              <input
                value={desiredSalaryMax}
                onChange={(e) => setDesiredSalaryMax(e.target.value)}
                className="p-3 bg-white/10 border border-cyan-400/20 rounded-xl text-cyan-100"
                placeholder="Max"
              />
            </div>
          </div>
          <div>
            <label className="block text-cyan-200 text-sm mb-2">Work mode</label>
            <select
              value={workMode}
              onChange={(e) => setWorkMode(e.target.value)}
              className="w-full p-3 bg-white/10 border border-cyan-400/20 rounded-xl text-cyan-100"
            >
              <option value="remote">Remote</option>
              <option value="hybrid">Hybrid</option>
              <option value="onsite">On-site</option>
            </select>
          </div>
          <div>
            <label className="block text-cyan-200 text-sm mb-2">Location preferences</label>
            <input
              value={locations}
              onChange={(e) => setLocations(e.target.value)}
              placeholder="City, Country or Remote"
              className="w-full p-3 bg-white/10 border border-cyan-400/20 rounded-xl text-cyan-100"
            />
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-cyan-200 text-sm mb-2">Availability</label>
            <select
              value={availability}
              onChange={(e) => setAvailability(e.target.value)}
              className="w-full p-3 bg-white/10 border border-cyan-400/20 rounded-xl text-cyan-100"
            >
              <option value="immediate">Immediate</option>
              <option value="1month">1 month notice</option>
              <option value="3months">3 months notice</option>
            </select>
          </div>
          <div>
            <div className="text-cyan-200 text-sm mb-2">Employment type</div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              {Object.entries(employmentTypes).map(([k, v]) => (
                <label key={k} className="flex items-center gap-2 text-cyan-100">
                  <input
                    type="checkbox"
                    checked={v}
                    onChange={() => setEmploymentTypes((prev) => ({ ...prev, [k]: !prev[k] }))}
                    className="form-checkbox h-4 w-4 text-cyan-500"
                  />
                  {k === "fulltime" && "Full-time"}
                  {k === "parttime" && "Part-time"}
                  {k === "internship" && "Internship"}
                  {k === "freelance" && "Freelance"}
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}