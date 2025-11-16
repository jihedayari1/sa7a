// components/settings/NotificationSettings.js
import React, { useState } from "react";

export default function NotificationSettings({ isVisible, toast }) {
  const [notify, setNotify] = useState({
    jobs: true,
    apps: true,
    ai: true,
    promo: false
  });
  const [channels, setChannels] = useState({
    email: true,
    inapp: true,
    sms: false
  });

  return (
    <section className={`
      w-full bg-white/5 backdrop-blur-lg rounded-2xl border border-cyan-400/20 p-5 sm:p-6
      transform transition-all duration-700 ease-out
      ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'}
    `}>
      <h3 className="text-cyan-100 text-xl font-semibold mb-4">Notifications & Alerts</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3">
          {[
            { key: "jobs", label: "New job matches" },
            { key: "apps", label: "Application updates" },
            { key: "ai", label: "AI assistant messages" },
            { key: "promo", label: "System or promotional alerts" }
          ].map((n) => (
            <div key={n.key} className="flex items-center justify-between bg-white/5 border border-cyan-400/20 rounded-xl p-3">
              <div className="text-cyan-100">{n.label}</div>
              <button
                type="button"
                onClick={() => setNotify((prev) => ({ ...prev, [n.key]: !prev[n.key] }))}
                className={`w-12 h-6 rounded-full transition-colors ${notify[n.key] ? "bg-cyan-500" : "bg-gray-600"}`}
              >
                <span className={`block w-5 h-5 bg-white rounded-full transform transition-transform ${notify[n.key] ? "translate-x-6" : "translate-x-1"} mt-[2px]`} />
              </button>
            </div>
          ))}
        </div>
        <div className="space-y-3">
          <div className="text-cyan-200 text-sm">Notification channels</div>
          {[
            { key: "email", label: "Email" },
            { key: "inapp", label: "In-app" },
            { key: "sms", label: "SMS" }
          ].map((c) => (
            <label key={c.key} className="flex items-center gap-3 text-cyan-100">
              <input
                type="checkbox"
                checked={channels[c.key]}
                onChange={() => setChannels((prev) => ({ ...prev, [c.key]: !prev[c.key] }))}
                className="form-checkbox h-5 w-5 text-cyan-500"
              />
              {c.label}
            </label>
          ))}
        </div>
      </div>
    </section>
  );
}