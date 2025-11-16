import React from 'react';
import About from '../components/About';
import NavBar from '../components/NavBar';
import Footer from '../components/Footer';

export default function AboutUs() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-blue-900 to-cyan-900">
      <NavBar />
      <About />
        <Footer />
    </div>

  );
}
