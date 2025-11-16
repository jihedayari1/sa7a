import React from 'react';
import NavBar from '../components/NavBar';
import SideBar from '../components/SideBar';
import Jobfinder from '../components/Jobfinder';

export default function JobFinder() {
  return (
    <div className="bg-gray-900 min-h-screen flex flex-col">
      <div className="min-h-screen flex bg-gradient-to-br from-gray-900 via-blue-900 to-cyan-900">
        <SideBar />
        <div className="flex-1 flex flex-col">
          <NavBar />
          <main className="flex-1">
            <Jobfinder />
          </main>
        </div>
      </div>
    </div>
  );
}
