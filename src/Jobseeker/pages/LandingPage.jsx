import React from 'react'
import SideBar from '../components/SideBar' 
import Header from '../components/Header'


import NavBar from '../components/NavBar'

export default function LandingPage() {


  

  return (
    <div className="min-h-screen flex  bg-gradient-to-br from-gray-900 via-blue-900 to-cyan-900">
      {/* Sidebar */}
      <SideBar />
      
      {/* Main Content */}
      <div className="flex-1">
        <NavBar />
        <Header />
    
      </div>
    </div>
  )
}
