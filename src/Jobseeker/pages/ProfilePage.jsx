import React from 'react';
import Profile from '../components/Profile';
import NavBar from '../components/NavBar';
import SideBar from '../components/SideBar';
export default function ProfilePage() {
  return (
    <div className="min-h-screen flex bg-gradient-to-br from-gray-900 via-blue-900 to-cyan-900">
      <SideBar />
      <div className="flex-1 flex flex-col">
        <NavBar />
        <Profile />
      </div>
    </div>
  );
}