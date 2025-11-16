// Sidebar.jsx
import React, { useState, useEffect } from "react";
import { FaBars, FaTimes, FaHome, FaRobot, FaFileAlt, FaUser, FaComments, FaBriefcase, FaCog } from "react-icons/fa";
import { Link, useLocation, useNavigate } from 'react-router-dom';
import logoImage from '../assets/rec3-removebg-preview.png';

const menuItems = [
  { name: "Dashboard", icon: <FaHome />, to: "/land" },
  { name: "AI Assistant", icon: <FaRobot />, to: "/aiassistant" },
  { name: "AI Resume Review", icon: <FaFileAlt />, to: "/airesume" },
  { name: "Mock Interviews", icon: <FaComments />, to: "/mockinterview" },
  { name: "Job Finder & Career Insights", icon: <FaBriefcase />, to: "/jobfinder" },
  { name: "Profile", icon: <FaUser />, to: "/seeker/profile" },
];

const settingsItems = [
  { key: 'profile', label: 'Profile' },
  { key: 'security', label: 'Account & Security' },
  { key: 'ai', label: 'AI Assistant Preferences' },
  { key: 'jobs', label: 'Job Preferences' },
  { key: 'notifications', label: 'Notifications & Alerts' },
  { key: 'billing', label: 'Subscription & Billing' },
  { key: 'integrations', label: 'Connected Accounts' },
  { key: 'developer', label: 'Developer / API' },
];

const SideBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const searchParams = new URLSearchParams(location.search);
  const activeTab = searchParams.get('tab') || 'profile';
  
  // Check if we're on settings page
  const isSettingsPage = location.pathname === '/settings' || 
                        location.pathname === '/seeker/settings' || 
                        location.pathname.startsWith('/seeker/settings');

  // Sync settingsOpen state with route changes
  useEffect(() => {
    const isCurrentlySettingsPage = location.pathname === '/settings' || 
                                   location.pathname === '/seeker/settings' || 
                                   location.pathname.startsWith('/seeker/settings');
    setSettingsOpen(isCurrentlySettingsPage);
  }, [location.pathname]);

  const handleSettingsClick = () => {
    if (!isSettingsPage) {
      navigate('/seeker/settings?tab=profile');
      setSettingsOpen(true);
    } else {
      setSettingsOpen(!settingsOpen);
    }
  };

  const handleMenuItemClick = () => {
    // Close sidebar on mobile when menu item is clicked
    if (window.innerWidth < 768) {
      setIsOpen(false);
    }
  };

  const handleSettingsItemClick = () => {
    // Close sidebar on mobile when settings item is clicked
    if (window.innerWidth < 768) {
      setIsOpen(false);
    }
  };

  // Close sidebar when clicking on overlay
  const handleOverlayClick = () => {
    setIsOpen(false);
  };

  return (
    <>
      {/* Mobile Header Bar */}
      <div className="md:hidden flex justify-between items-center p-4 bg-gradient-to-r from-gray-800 to-blue-900 backdrop-blur-lg fixed  w-63 z-50 border-b border-cyan-400/20 top-0 left-0 h-14">
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="text-cyan-200 text-2xl p-2 rounded-lg hover:bg-cyan-600/20 transition-colors"
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
        
        <Link to="/land" onClick={handleMenuItemClick}>
          <img
            src={logoImage}
            alt="Recrutopia Logo"
            className="h-8 w-auto object-contain"
          />
        </Link>
        
        {/* Placeholder to balance the layout */}
        <div className="w-10"></div>
      </div>

      {/* Overlay for mobile when sidebar is open */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 md:hidden backdrop-blur-sm"
          onClick={handleOverlayClick}
        />
      )}

      {/* Sidebar - Now completely fixed on desktop */}
      <div className={`
        w-64 
        fixed top-0 left-0 z-40
        h-screen
        transition-transform duration-300 ease-in-out
        ${isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
      `}>
        <aside className={`
          w-full h-full
          bg-gradient-to-br from-gray-800 via-blue-900 to-cyan-900 
          backdrop-blur-lg 
          p-6
          overflow-y-auto
          flex flex-col
        `}>
          {/* Logo - Hidden on mobile since it's in header */}
          <Link to="/land" className="mb-8 hidden md:flex justify-center" onClick={handleMenuItemClick}>
            <img
              src={logoImage}
              alt="Recrutopia Logo"
              className="h-14 w-14 md:h-20 md:w-60 object-contain cursor-pointer"
            />
          </Link>

          {/* Sidebar menu content */}
          <div className="mt-4 md:mt-10 flex-1">
            <ul className="flex flex-col gap-2 md:gap-3">
              {menuItems.map(item => (
                <li key={item.name}>
                  <Link
                    to={item.to}
                    onClick={handleMenuItemClick}
                    className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer hover:bg-cyan-600/20 transition-all duration-200
                      ${location.pathname === item.to ? "bg-cyan-600/30 font-semibold text-white" : "text-cyan-200 hover:text-white"}
                    `}
                  >
                    <span className="text-lg">{item.icon}</span>
                    <span className="text-sm md:text-base">{item.name}</span>
                  </Link>
                </li>
              ))}

              {/* Settings with submenu */}
              <li>
                <button
                  type="button"
                  onClick={handleSettingsClick}
                  className={`w-full flex items-center justify-between gap-3 p-3 rounded-lg hover:bg-cyan-600/20 transition-all duration-200
                    ${isSettingsPage ? "bg-cyan-600/30 font-semibold text-white" : "text-cyan-200 hover:text-white"}
                  `}
                >
                  <span className="flex items-center gap-3">
                    <span className="text-lg"><FaCog /></span>
                    <span className="text-sm md:text-base">Settings</span>
                  </span>
                  <svg 
                    className={`w-4 h-4 transition-transform duration-200 flex-shrink-0 ${settingsOpen ? 'rotate-180' : 'rotate-0'}`} 
                    viewBox="0 0 20 20" 
                    fill="currentColor"
                  >
                    <path d="M5.23 7.21a.75.75 0 011.06.02L10 11.085l3.71-3.855a.75.75 0 111.08 1.04l-4.24 4.4a.75.75 0 01-1.08 0l-4.24-4.4a.75.75 0 01.02-1.06z" />
                  </svg>
                </button>
                
                {/* Settings Submenu */}
                {settingsOpen && (
                  <ul className="mt-2 ml-4 md:ml-8 flex flex-col gap-1 md:gap-2 border-l-2 border-cyan-600/30 pl-2 md:pl-4">
                    {settingsItems.map(item => (
                      <li key={item.key}>
                        <Link
                          to={`/seeker/settings?tab=${item.key}`}  
                          onClick={handleSettingsItemClick}
                          className={`block px-3 py-2 rounded-lg text-sm transition-colors
                            ${isSettingsPage && activeTab === item.key
                              ? 'bg-cyan-600/30 text-cyan-100 font-medium'
                              : 'text-cyan-200 hover:bg-cyan-600/10 hover:text-white'}
                          `}
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            </ul>
          </div>

          {/* Mobile bottom padding */}
          <div className="h-20 md:h-0"></div>
        </aside>
      </div>

      {/* This ensures the main content doesn't go behind the sidebar on desktop */}
      <div className="hidden md:block w-64 flex-shrink-0"></div>
    </>
  );
};

export default SideBar;