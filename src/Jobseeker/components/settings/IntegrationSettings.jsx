// components/settings/IntegrationSettings.js
import React, { useState } from "react";

export default function IntegrationSettings({ isVisible, toast }) {
  const [linkedInConnected, setLinkedInConnected] = useState(false);
  const [indeedConnected, setIndeedConnected] = useState(false);
  const [googleConnected, setGoogleConnected] = useState(false);
  const [gitConnected, setGitConnected] = useState(false);
  const [calendarConnected, setCalendarConnected] = useState(false);

  const integrations = [
    { label: "LinkedIn", state: linkedInConnected, setter: setLinkedInConnected },
    { label: "Indeed", state: indeedConnected, setter: setIndeedConnected },
    { label: "Google", state: googleConnected, setter: setGoogleConnected },
    { label: "GitHub", state: gitConnected, setter: setGitConnected },
    { label: "Calendar", state: calendarConnected, setter: setCalendarConnected }
  ];

  return (
    <section className={`
      w-full bg-white/5 backdrop-blur-lg rounded-2xl border border-cyan-400/20 p-5 sm:p-6
      transform transition-all duration-700 ease-out
      ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'}
    `}>
      <h3 className="text-cyan-100 text-xl font-semibold mb-4">Connected Accounts / Integrations</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {integrations.map((i) => (
          <div key={i.label} className="flex items-center justify-between bg-white/5 border border-cyan-400/20 rounded-xl p-3">
            <div className="text-cyan-100">{i.label}</div>
            <button
              type="button"
              onClick={() => i.setter((v) => !v)}
              className={`px-4 py-1.5 rounded-full text-sm ${i.state ? "bg-cyan-600 text-white" : "bg-white/10 text-cyan-100 border border-cyan-400/20"} transition`}
            >
              {i.state ? "Connected" : "Connect"}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}