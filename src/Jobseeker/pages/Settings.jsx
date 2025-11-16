import React from "react";
import { useSearchParams } from "react-router-dom";
import SideBar from "../components/SideBar";
import NavBar from "../components/NavBar";
import Settings from "../components/Settings";

export default function SettingsPage() {
  const [params] = useSearchParams();
  const activeTab = params.get('tab') || 'profile';

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-cyan-900 flex">
      <SideBar />
      <div className="flex-1 flex flex-col min-h-screen overflow-hidden">
        <NavBar />
        <main className="flex-1 overflow-y-auto">
          <Settings activeTab={activeTab} />
        </main>
      </div>
    </div>
  );
}
