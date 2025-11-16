import React from 'react';
import NavBar from '../components/NavBar';
import SideBar from '../components/SideBar';
import Resume from '../components/Resume';

export default function AIResume() {
  return (
    <div className="min-h-screen flex bg-gradient-to-br from-gray-900 via-blue-900 to-cyan-900">
      <SideBar />
      <div className="flex-1 flex flex-col">
        <NavBar />
      <main>
        <Resume />
      </main>
      </div>
    </div>
  );
}
