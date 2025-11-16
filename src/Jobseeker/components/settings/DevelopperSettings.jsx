// components/settings/DeveloperSettings.js
import React, { useState } from "react";

export default function DeveloperSettings({ isVisible, toast }) {
  const [apiKey, setApiKey] = useState("rk_live_************************");
  const [webhookUrl, setWebhookUrl] = useState("");

  const copyApiKey = async () => {
    try {
      await navigator.clipboard.writeText(apiKey);
      toast("API key copied");
    } catch {
      toast("Failed to copy");
    }
  };

  const regenerateApiKey = () => {
    setApiKey("rk_live_" + Math.random().toString(36).slice(2) + "***************");
    toast("API key regenerated");
  };

  return (
    <section className={`
      w-full bg-white/5 backdrop-blur-lg rounded-2xl border border-cyan-400/20 p-5 sm:p-6
      transform transition-all duration-700 ease-out
      ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'}
    `}>
      <h3 className="text-cyan-100 text-xl font-semibold mb-4">Developer / API Access</h3>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div>
            <label className="block text-cyan-200 text-sm mb-2">API Key</label>
            <div className="flex items-center gap-3">
              <input
                readOnly
                value={apiKey}
                className="flex-1 p-3 bg-white/10 border border-cyan-400/20 rounded-xl text-cyan-100"
              />
              <button type="button" onClick={copyApiKey} className="px-3 py-2 rounded-lg text-sm bg-white/10 text-cyan-100 border border-cyan-400/20 hover:bg-white/15 transition">Copy</button>
              <button type="button" onClick={regenerateApiKey} className="px-3 py-2 rounded-lg text-sm bg-gradient-to-r from-cyan-600 to-blue-600 text-white hover:from-cyan-500 hover:to-blue-500 transition">Regenerate</button>
            </div>
          </div>
          <div>
            <label className="block text-cyan-200 text-sm mb-2">Webhook URL</label>
            <input
              value={webhookUrl}
              onChange={(e) => setWebhookUrl(e.target.value)}
              placeholder="https://your-server.com/hooks/recrutopia"
              className="w-full p-3 bg-white/10 border border-cyan-400/20 rounded-xl text-cyan-100"
            />
          </div>
        </div>
        <div>
          <div className="text-cyan-100 font-medium mb-2">Activity Logs</div>
          <div className="h-32 overflow-auto text-sm bg-white/5 border border-cyan-400/20 rounded-xl p-3 text-cyan-200/90">
            <div>[Now] Regenerated API key</div>
            <div>[2h ago] Connected GitHub</div>
            <div>[Yesterday] Enabled AI remote focus</div>
          </div>
        </div>
      </div>
    </section>
  );
}