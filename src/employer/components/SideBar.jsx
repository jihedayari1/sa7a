import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  FaHome, 
  FaBriefcase, 
  FaUsers, 
  FaCog, 
  FaBars, 
  FaTimes,
  FaBuilding,
  FaChartLine,
  FaFileAlt,
  FaBell,
  FaUserTie
} from 'react-icons/fa';

const EmployerSideBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const menuItems = [
    { 
      path: "/employer/land", 
      icon: <FaHome className="text-lg" />, 
      label: "Dashboard",
      description: "Overview & Analytics"
    },
    { 
      path: "/employer/jobs", 
      icon: <FaBriefcase className="text-lg" />, 
      label: "Job Posts",
      description: "Manage Job Listings"
    },
    { 
      path: "/employer/candidates", 
      icon: <FaUsers className="text-lg" />, 
      label: "Candidates",
      description: "View Applications"
    },
    { 
      path: "/employer/company", 
      icon: <FaBuilding className="text-lg" />, 
      label: "Company Profile",
      description: "Brand & Settings"
    },
    { 
      path: "/employer/analytics", 
      icon: <FaChartLine className="text-lg" />, 
      label: "Analytics",
      description: "Performance Insights"
    },
    { 
      path: "/employer/settings", 
      icon: <FaCog className="text-lg" />, 
      label: "Settings",
      description: "Account & Preferences"
    },
  ];

  const baseClasses = "flex items-center gap-4 p-4 rounded-xl transition-all duration-300 group relative overflow-hidden";
  const activeClasses = "bg-gradient-to-r from-cyan-600/30 to-blue-600/30 text-white border-l-4 border-cyan-400 shadow-lg shadow-cyan-500/20";
  const inactiveClasses = "text-cyan-200 hover:bg-cyan-600/20 hover:text-white hover:scale-105 hover:shadow-lg";

  return (
    <>
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 bg-gradient-to-r from-gray-800 to-blue-900 backdrop-blur-lg border-b border-cyan-400/20 fixed top-0 left-0 right-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-white font-bold">
            <FaUserTie />
          </div>
          <div>
            <h1 className="text-white font-bold text-lg">Employer Portal</h1>
            <p className="text-cyan-200 text-xs">Recruitment Dashboard</p>
          </div>
        </div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-cyan-200 p-2 rounded-lg hover:bg-cyan-600/20 transition-colors"
        >
          {isOpen ? <FaTimes className="text-xl" /> : <FaBars className="text-xl" />}
        </button>
      </div>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        w-80 md:w-64 h-screen bg-gradient-to-b from-gray-900 via-blue-900 to-cyan-900 backdrop-blur-xl
        border-r border-cyan-400/20 shadow-2xl
        fixed md:relative top-0 left-0 z-40 md:z-auto
        transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        
        {/* Header */}
        <div className="p-6 border-b border-cyan-400/20">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-white shadow-lg">
              <FaBuilding className="text-xl" />
            </div>
            <div>
              <h2 className="text-white font-bold text-xl">Recrutopia</h2>
              <p className="text-cyan-300 text-sm">Employer Portal</p>
            </div>
          </div>
          
          {/* Quick Stats */}
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="bg-cyan-600/20 rounded-lg p-2 text-center border border-cyan-400/30">
              <div className="text-cyan-300 font-bold">12</div>
              <div className="text-cyan-400">Active Jobs</div>
            </div>
            <div className="bg-blue-600/20 rounded-lg p-2 text-center border border-blue-400/30">
              <div className="text-blue-300 font-bold">47</div>
              <div className="text-blue-400">Applicants</div>
            </div>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="p-4 flex-1">
          <ul className="space-y-2">
            {menuItems.map((item, index) => {
              const isActive = location.pathname === item.path;
              return (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) => `
                      ${baseClasses} 
                      ${isActive ? activeClasses : inactiveClasses}
                      transform transition-all duration-500
                      ${isOpen ? 'translate-x-0 opacity-100' : 'translate-x-4 opacity-0 md:translate-x-0 md:opacity-100'}
                    `}
                    style={{
                      transitionDelay: `${index * 100}ms`
                    }}
                  >
                    {/* Animated Background */}
                    <div className={`
                      absolute inset-0 bg-gradient-to-r from-cyan-600/10 to-blue-600/10 rounded-xl
                      transition-all duration-300
                      ${isActive ? 'opacity-100' : 'opacity-0'}
                    `}></div>
                    
                    {/* Icon with glow effect */}
                    <div className={`
                      relative z-10 p-2 rounded-lg transition-all duration-300
                      ${isActive 
                        ? 'bg-cyan-500 text-white shadow-lg shadow-cyan-500/50' 
                        : 'bg-cyan-600/20 text-cyan-300 group-hover:bg-cyan-500 group-hover:text-white'
                      }
                    `}>
                      {item.icon}
                    </div>
                    
                    {/* Text Content */}
                    <div className="relative z-10 flex-1 min-w-0">
                      <div className={`
                        font-semibold transition-colors duration-300
                        ${isActive ? 'text-white' : 'text-cyan-200 group-hover:text-white'}
                      `}>
                        {item.label}
                      </div>
                      <div className={`
                        text-xs transition-all duration-300
                        ${isActive ? 'text-cyan-300' : 'text-cyan-400 group-hover:text-cyan-300'}
                        ${isActive ? 'max-h-6 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}
                      `}>
                        {item.description}
                      </div>
                    </div>

                    {/* Active Indicator */}
                    {isActive && (
                      <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                        <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                      </div>
                    )}

                    {/* Hover Effect */}
                    <div className={`
                      absolute right-0 top-1/2 transform -translate-y-1/2 w-1 h-8 bg-cyan-400 rounded-l-lg
                      transition-all duration-300
                      ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}
                    `}></div>
                  </NavLink>
                </li>
              );
            })}
          </ul>

          {/* Upgrade Banner */}
          <div className="mt-8 p-4 bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-xl border border-purple-400/30">
            <div className="text-center">
              <FaChartLine className="text-purple-300 text-lg mx-auto mb-2" />
              <h3 className="text-white font-semibold text-sm mb-1">Pro Features</h3>
              <p className="text-purple-300 text-xs mb-3">Unlock advanced analytics</p>
              <button className="w-full px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-xs font-semibold rounded-lg hover:from-purple-500 hover:to-pink-500 transition-all shadow-lg shadow-purple-500/25">
                Upgrade Now
              </button>
            </div>
          </div>
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-cyan-400/20">
          <div className="flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-cyan-600/20 transition-all cursor-pointer group">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center text-white text-sm font-bold">
              JD
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-white text-sm font-semibold truncate">John Doe</div>
              <div className="text-cyan-400 text-xs truncate">Employer Account</div>
            </div>
            <FaBell className="text-cyan-400 text-sm group-hover:text-cyan-300" />
          </div>
        </div>
      </aside>

      {/* Spacer for mobile header */}
      <div className="md:hidden h-20"></div>
    </>
  );
};

export default EmployerSideBar;