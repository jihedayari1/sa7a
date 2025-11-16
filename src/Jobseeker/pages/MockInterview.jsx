import React from 'react';
import NavBar from '../components/NavBar';
import Mock from '../components/Mock';
import SideBar from '../components/SideBar';

export default function MockInterview() {
  return (
    <div className="min-h-screen flex bg-gradient-to-br from-gray-900 via-blue-900 to-cyan-900">
      <SideBar />
      <div className="flex-1 flex flex-col">
        <NavBar />
        <Mock />
      </div>
    </div>
  );
}
