import React, { useState } from 'react';
import logoImage from '../assets/rec3-removebg-preview.png';
import AnimatedMenu from '../../Guest/animations/NavBarAnimation';

export default function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false); // FULL SCREEN MENU

  return (
    <>
      <nav className="  md:pt-10 lg:pt-5 relative ">
        <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8">
          <div className="flex justify-between items-center h-14 sm:h-16 md:h-16">

            {/* LOGO */}
            <div className="flex items-center">
              <img
                src={logoImage}
                alt="Recrutopia Logo"
                className="h-22 w-22 sm:h-26 sm:w-26 md:h-70 md:w-70 lg:-translate-x-40 object-contain 
                drop-shadow-[0_0_10px_rgba(34,211,238,0.4)]
                hover:drop-shadow-[0_0_15px_rgba(56,189,248,0.6)]
                transition-all duration-300 cursor-pointer"
              />
            </div>

            {/* MENU BUTTON */}
            <div className="flex items-center">
              <button
                onClick={() => setMenuOpen(true)}
                className="px-4 py-2 bg-white/10 border border-cyan-400/30 text-cyan-100 rounded-xl font-bold hover:bg-cyan-500/10 lg:translate-x-40 hover:text-white transition-all text-lg sm:text-xl md:text-2xl shadow"
              >
               ☰
              </button>
            </div>

          </div>
        </div>
      </nav>

      {/* FULL SCREEN ANIMATED MENU */}
      <AnimatedMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
