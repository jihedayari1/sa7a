import React from 'react';
import { Link } from 'react-router-dom';
import logoImage from '../assets/rec-removebg-preview.png';

function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-cyan-900 text-white py-12 px-4 border-t border-cyan-500/20">
      <div className="max-w-6xl mx-auto flex flex-col items-center">
      
   
        <div className="flex items-center space-x-4 mb-8">
          <img 
            src={logoImage} 
            alt="Recrutopia Logo" 
            className="w-40 h-40 object-contain drop-shadow-[0_0_10px_rgba(34,211,238,0.4)]"
          />
          <div className="text-left leading-tight">
            <p className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-400">
              Recrutopia
            </p>
            <p className="text-sm text-cyan-200/80 font-medium">AI-Powered Career Platform</p>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="mb-8 pt-6 text-center">
          <p className="mb-4 text-cyan-100 font-medium text-lg drop-shadow-[0_0_6px_rgba(34,211,238,0.3)]">
            Get Career Insights Delivered to Your Inbox
          </p>
          <form className="flex flex-col sm:flex-row items-center sm:space-x-3 space-y-3 sm:space-y-0">
            <input
              type="email"
              placeholder="Enter your email"
              className="
                rounded-full w-70 px-6 py-3 
                bg-white/5 backdrop-blur-lg 
                border border-cyan-400/30 
                text-cyan-50 placeholder-cyan-200/60 
                focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent
                transition-all duration-300
              "
            />
            <button
              type="submit"
              className="
                bg-gradient-to-r from-cyan-600 to-blue-600 
                text-white px-8 py-3 rounded-full 
                font-semibold 
                hover:from-cyan-500 hover:to-blue-500 
                transition-all duration-300 
                shadow-lg shadow-cyan-500/25
                border border-cyan-400/30
                hover:scale-105
              "
            >
              Subscribe
            </button>
          </form>
        </div>

     

        {/* Social Links */}
        <div className="flex space-x-6 mb-8">
          <a href="#" className="
            w-10 h-10 
            bg-white/5 backdrop-blur-sm 
            border border-cyan-400/20 
            rounded-full 
            flex items-center justify-center
            hover:bg-cyan-500/10 hover:border-cyan-300/40 
            transition-all duration-300
            group
          ">
            <svg className="w-5 h-5 text-cyan-200 group-hover:text-cyan-100" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
            </svg>
          </a>
          <a href="#" className="
            w-10 h-10 
            bg-white/5 backdrop-blur-sm 
            border border-cyan-400/20 
            rounded-full 
            flex items-center justify-center
            hover:bg-cyan-500/10 hover:border-cyan-300/40 
            transition-all duration-300
            group
          ">
            <svg className="w-5 h-5 text-cyan-200 group-hover:text-cyan-100" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
          </a>
          <a href="#" className="
            w-10 h-10 
            bg-white/5 backdrop-blur-sm 
            border border-cyan-400/20 
            rounded-full 
            flex items-center justify-center
            hover:bg-cyan-500/10 hover:border-cyan-300/40 
            transition-all duration-300
            group
          ">
            <svg className="w-5 h-5 text-cyan-200 group-hover:text-cyan-100" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.042-3.441.219-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.748-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001.012.017 12.014 0 12.017 0 12.017 0z"/>
            </svg>
          </a>
        </div>

        <div className="text-sm text-cyan-200/70 space-x-6 mb-4 flex flex-wrap justify-center gap-4">
          <Link to="/careers" className="hover:text-cyan-100 transition-colors duration-300">Careers</Link>
          <span className="text-cyan-400/40">|</span>
          <Link to="/privacy" className="hover:text-cyan-100 transition-colors duration-300">Privacy Policy</Link>
          <span className="text-cyan-400/40">|</span>
          <Link to="/terms" className="hover:text-cyan-100 transition-colors duration-300">Terms & Conditions</Link>
        </div>

        {/* Copyright */}
        <div className="text-xs text-cyan-200/50 text-center">
          © 2025 Recrutopia AI. Empowering careers across Sub-Saharan Africa and MENA regions.
        </div>
      </div>
    </footer>
  );
}

export default Footer;