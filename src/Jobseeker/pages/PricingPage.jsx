import React from 'react'
import NavBar from '../../Jobseeker/components/NavBar'
import Pricing from '../../Jobseeker/components/Pricing'
import SideBar from '../components/SideBar';
export default function PricingPage() {
  return (
    <div className="min-h-screen flex bg-gradient-to-br from-gray-900 via-blue-900 to-cyan-900">
      <SideBar />
      <div className="flex-1 flex flex-col">
        <NavBar />
        <Pricing />
      </div>
    </div>
  );
}
