import React from 'react';
import NavBar from '../components/NavBar';
import Assistant from '../components/Assistant';

import SideBar from '../components/SideBar';

export default function AIAssistant() {
  return (
    <div className="min-h-screen flex bg-gradient-to-br from-gray-900 via-blue-900 to-cyan-900">
      <SideBar />
       <div className="flex-1 flex flex-col">
        <NavBar />
        <main className="flex-1" >
          <Assistant /> </main>
     
      </div>
    </div>
  );
}
