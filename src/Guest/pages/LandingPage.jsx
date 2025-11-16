import React from 'react'
import NavBar from '../components/NavBar'
import Header from '../components/Header'




import { Navigate , useNavigate } from 'react-router-dom'
import Features from '../components/Features'
import Footer from '../components/Footer'

export default function LandingPage() {
  const Navigate = useNavigate();
  const HandleExplore = () => {
    Navigate('/course')}
  return (
    <div className="min-h-screen bg-gray-50 relative">
      <div className="absolute w-full z-50">
        <NavBar />
      </div>
      <Header />
      <Features id="next-section" />
    
      <Footer />
    </div>
  )
}