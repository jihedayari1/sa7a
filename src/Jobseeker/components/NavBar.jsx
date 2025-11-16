import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

export default function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showNotif, setShowNotif] = useState(false);
  const [showSaved, setShowSaved] = useState(false);
  const [query, setQuery] = useState('');
  const [darkMode, setDarkMode] = useState(false);
  const [user, setUser] = useState({
    email: "jobseeker@example.com",
    username: "Jobseeker"
  });
  const [showSettingsDrop, setShowSettingsDrop] = useState(false);
  const navigate = useNavigate();
  const closeProfileTimer = React.useRef(null);

  // Fetch user data from localStorage
  useEffect(() => {
    const fetchUserData = () => {
      try {
        const loggedUser = localStorage.getItem('loggedUser');
        console.log('🔍 NavBar - Raw localStorage data:', loggedUser);
        
        if (loggedUser) {
          const userData = JSON.parse(loggedUser);
          console.log('📊 NavBar - Parsed user data:', userData);
          
          // Map common field names for username and email
          const username = userData.username || userData.name || userData.userName || 'Jobseeker';
          const email = userData.email || userData.userEmail || userData.mail || 'jobseeker@example.com';
          const title = userData.title || userData.position || userData.role || 'Software Engineer';
          
          setUser({
            username,
            email,
            title
          });
        } else {
          console.log('❌ NavBar - No user found in localStorage');
          // Keep default values
        }
      } catch (error) {
        console.error('❌ NavBar - Error fetching user data:', error);
        // Keep default values on error
      }
    };

    fetchUserData();
  }, []);

  useEffect(() => {
    // Persist dark mode preference
    const saved = localStorage.getItem('recrutopia_dark') === '1';
    setDarkMode(saved);
    if (saved) document.documentElement.classList.add('dark');
  }, []);

  const toggleDark = () => {
    const next = !darkMode;
    setDarkMode(next);
    localStorage.setItem('recrutopia_dark', next ? '1' : '0');
    document.documentElement.classList.toggle('dark', next);
  };

  const handleLogout = () => {
    // Clear all auth-related data
    try {
      localStorage.removeItem('seeker_auth');
      localStorage.removeItem('role');
      localStorage.removeItem('auth_role');
      localStorage.removeItem('userType');
      localStorage.removeItem('accountType');
      localStorage.removeItem('seekerToken');
      localStorage.removeItem('loggedUser'); // Also remove the user data
    } catch (error) {
      console.error('Error during logout:', error);
    }
    navigate('/login', { replace: true });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    navigate(`/jobfinder?q=${encodeURIComponent(q)}`);
  };

  const openAIChat = () => navigate('/aiassistant');
  const openSaved = () => navigate('/jobfinder?saved=1');
  const openSettings = () => navigate('/settings?tab=profile');
  const openProfile = () => navigate('/profile');

  const openProfileMenu = () => {
    if (closeProfileTimer.current) {
      clearTimeout(closeProfileTimer.current);
      closeProfileTimer.current = null;
    }
    setShowProfile(true);
  };

  const scheduleCloseProfileMenu = () => {
    if (closeProfileTimer.current) clearTimeout(closeProfileTimer.current);
    closeProfileTimer.current = setTimeout(() => {
      setShowProfile(false);
      closeProfileTimer.current = null;
    }, 220);
  };

  const getInitials = (name) => {
    if (!name || name === 'Jobseeker') return 'JS';
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <nav className="bg-gradient-to-r from-gray-900 via-blue-900 to-cyan-900 shadow-lg md:pt-10 lg:pt-5 relative border-b border-cyan-400/20">
      <div className="max-w-7xl mx-auto px-1 sm:px-4 lg:px-8">
        <div className="flex justify-between items-center h-14 sm:h-16 md:h-16">
          {/* Left side - Empty on mobile, contains links on desktop */}
          <div className="flex items-center">
            {/* Desktop menu - Left links */}
            <div className="hidden md:flex space-x-6 text-cyan-100">
              <Link to='/pricing' className='hover:text-cyan-300 transition-colors duration-300 hover:scale-105 font-medium group relative'>
                Subscription
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-cyan-400 group-hover:w-full transition-all duration-300"></span>
              </Link>
              
              <Link to='/airesume' className='hover:text-cyan-300 transition-colors duration-300 hover:scale-105 font-medium group relative'>
                AI Resume Review
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-cyan-400 group-hover:w-full transition-all duration-300"></span>
              </Link>
              <Link to='/jobfinder' className='hover:text-cyan-300 transition-colors duration-300 hover:scale-105 font-medium group relative'>
                Job Finder
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-cyan-400 group-hover:w-full transition-all duration-300"></span>
              </Link>
            </div>
          </div>

          {/* Center search - Hidden on mobile, visible on desktop */}
          <form onSubmit={handleSearch} className="hidden md:block mx-4 lg:mx-8 flex-1 max-w-[520px]">
            <div className="relative">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder='Search jobs, companies, skills, or try "Find me remote React jobs"...'
                className="w-full h-10 pl-4 pr-10 rounded-full bg-white/5 border border-cyan-400/20 text-cyan-100 placeholder-cyan-200/50 outline-none focus:border-cyan-300 focus:ring-2 focus:ring-cyan-500/20 transition"
              />
              <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full text-cyan-200 hover:text-cyan-100 hover:bg-cyan-500/10 transition">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-4.35-4.35M10 18a8 8 0 100-16 8 8 0 000 16z" />
                </svg>
              </button>
            </div>
          </form>

          {/* Right side - Contains all action buttons and mobile menu */}
          <div className="flex items-center space-x-2 md:space-x-3 relative">
            {/* Desktop quick actions + profile */}
            <div className="hidden md:flex items-center space-x-3">
              {/* Notifications */}
              <div
                className="relative"
                onMouseEnter={() => setShowNotif(true)}
                onMouseLeave={() => setShowNotif(false)}
              >
                <button className="p-2 rounded-full hover:bg-cyan-500/10 transition-colors">
                  <svg className="w-6 h-6 text-cyan-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                  </svg>
                </button>
                {showNotif && (
                  <div className="absolute right-0 mt-2 w-72 bg-white/10 backdrop-blur-lg rounded-xl shadow-xl border border-cyan-400/20 p-4 z-50">
                    <h4 className="text-cyan-200 font-semibold mb-2">What's New</h4>
                    <ul className="text-cyan-100 text-sm space-y-1">
                      <li>- New AI Resume Review launched!</li>
                      <li>- Mock Interview feature improved.</li>
                      <li>- Explore trending jobs in your field.</li>
                    </ul>
                  </div>
                )}
              </div>

              {/* AI Assistant Chat */}
              <button
                onClick={openAIChat}
                title="AI Assistant"
                className="p-2 rounded-full hover:bg-cyan-500/10 transition-colors"
              >
                <svg className="w-6 h-6 text-cyan-200" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M8 10h8M8 14h5M21 12c0 4.418-4.03 8-9 8-1.053 0-2.06-.164-3-.468L3 21l1.5-4C3.56 15.06 3 13.58 3 12 3 7.582 7.03 4 12 4s9 3.582 9 8z"/>
                </svg>
              </button>

              {/* Saved Jobs / Applications */}
              <div
                className="relative"
                onMouseEnter={() => setShowSaved(true)}
                onMouseLeave={() => setShowSaved(false)}
              >
                <button title="Saved / Applications" className="p-2 rounded-full hover:bg-cyan-500/10 transition-colors">
                  <svg className="w-6 h-6 text-cyan-200" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v15l-7-3-7 3V5z"/>
                  </svg>
                </button>
                {showSaved && (
                  <div className="absolute right-0 mt-2 w-64 bg-white/10 backdrop-blur-lg rounded-xl shadow-xl border border-cyan-400/20 p-3 z-50">
                    <button onClick={openSaved} className="w-full text-left text-cyan-100 text-sm px-3 py-2 rounded-lg hover:bg-white/10 transition">
                      View Saved Jobs
                    </button>
                    <button onClick={() => navigate('/jobfinder?tab=applications')} className="w-full text-left text-cyan-100 text-sm px-3 py-2 rounded-lg hover:bg-white/10 transition">
                      Tracked Applications
                    </button>
                  </div>
                )}
              </div>

              {/* Settings dropdown (desktop) */}
              <div
                className="relative"
                onMouseEnter={() => setShowSettingsDrop(true)}
                onMouseLeave={() => setShowSettingsDrop(false)}
              >
                <button
                  title="Settings"
                  className="p-2 rounded-full hover:bg-cyan-500/10 transition-colors"
                >
                  <svg className="w-6 h-6 text-cyan-200" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M12 8a4 4 0 100 8 4 4 0 000-8zm8.94 4a7.97 7.97 0 01-.34 2.3l2.03 1.58-2 3.46-2.39-1a8.06 8.06 0 01-1.99 1.16l-.36 2.56H7.11l-.36-2.56a8.06 8.06 0 01-1.99-1.16l-2.39 1-2-3.46 2.03-1.58A7.97 7.97 0 013.06 12c0-.79.12-1.55.34-2.27L1.37 8.15l2-3.46 2.39 1A8.06 8.06 0 017.75 4.5l.36-2.55h7.78l.36 2.55c.71.27 1.38.64 1.99 1.1l2.39-1 2 3.46-2.03 1.58c.22.72.34 1.48.34 2.27z"/>
                  </svg>
                </button>
                {showSettingsDrop && (
                  <div className="absolute right-0 mt-2 w-64 bg-white/10 backdrop-blur-lg rounded-xl shadow-xl border border-cyan-400/20 p-3 z-50">
                    <div className="grid grid-cols-1 gap-2">
                      {/*
                        - profile
                        - security
                        - ai
                        - jobs
                        - notifications
                        - billing
                        - integrations
                        - developer
                        - privacy (new)
                        - appearance (new)
                        - support (new)
                      */}
                      {/*
                        { k:'profile', l:'Profile' },
                        { k:'security', l:'Account & Security' },
                        { k:'ai', l:'AI Preferences' },
                        { k:'jobs', l:'Job Preferences' },
                        { k:'notifications', l:'Notifications' },
                        { k:'billing', l:'Billing & Subscription' },
                        { k:'integrations', l:'Integrations' },
                        { k:'developer', l:'Developer / API' },
                        { k:'privacy', l:'Privacy & Data' },        // NEW
                        { k:'appearance', l:'Appearance & Theme' }, // NEW
                        { k:'support', l:'Support & Help' }         // NEW
                      */}
                      {['profile', 'security', 'ai', 'jobs', 'notifications', 'billing', 'integrations', 'developer', 'privacy', 'appearance', 'support'].map((key, idx) => (
                        <button
                          key={key}
                          onClick={() => { navigate(`/settings?tab=${key}`); setShowSettingsDrop(false); }}
                          className="w-full text-left text-cyan-100 text-sm px-3 py-2 rounded-lg hover:bg-white/10 transition"
                        >
                          {key.charAt(0).toUpperCase() + key.slice(1).replace(/_/g, ' ')}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Profile */}
              <div
                className="relative"
                onMouseEnter={openProfileMenu}
                onMouseLeave={scheduleCloseProfileMenu}
              >
                <button className="p-2 rounded-full hover:bg-cyan-500/10 transition-colors">
                  <svg className="w-7 h-7 text-cyan-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M5.121 17.804A9 9 0 1112 21a9 9 0 01-6.879-3.196z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </button>

                {showProfile && (
                  <div
                    className="absolute right-0 top-full w-72 bg-white/10 backdrop-blur-lg rounded-xl shadow-xl border border-cyan-400/20 p-4 z-50"
                    onMouseEnter={openProfileMenu}
                    onMouseLeave={scheduleCloseProfileMenu}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-white font-bold text-lg">
                        {getInitials(user.username)}
                      </div>
                      <div>
                        <div className="text-cyan-100 font-semibold">{user.username}</div>
                        <div className="text-cyan-200 text-xs">{user.email}</div>
                        <div className="text-cyan-300/80 text-xs mt-1">{user.title || 'Software Engineer'}</div>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <button 
                        onClick={openProfile} 
                        className="w-full text-left text-cyan-100 text-sm px-3 py-2 rounded-lg hover:bg-white/10 transition"
                      >
                        View Profile
                      </button>
                      <button 
                        onClick={openSettings} 
                        className="w-full text-left text-cyan-100 text-sm px-3 py-2 rounded-lg hover:bg-white/10 transition"
                      >
                        Account Settings
                      </button>
                      <button
                        onClick={handleLogout}
                        className="w-full mt-1 px-4 py-2 rounded-full text-sm font-medium text-white bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 transition shadow-lg shadow-cyan-500/25"
                      >
                        Log Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Mobile menu button - Now properly on the right side */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-cyan-300 p-2 rounded-full bg-white/10 border border-cyan-400/30 shadow hover:text-cyan-200 hover:bg-cyan-500/10 transition-colors"
              >
                {isMenuOpen ? (
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white/10 backdrop-blur-lg rounded-lg shadow-2xl mt-2 p-4 mx-1 border border-cyan-400/20">
            <div className="flex flex-col space-y-3">
              <Link 
                to='/aiassistant' 
                className='text-cyan-100 hover:text-cyan-300 text-sm px-3 py-2 rounded-lg hover:bg-cyan-500/10 transition-all duration-300 font-medium'
                onClick={() => setIsMenuOpen(false)}
              >
                AI Assistant
              </Link>
              <Link 
                to='/airesume' 
                className='text-cyan-100 hover:text-cyan-300 text-sm px-3 py-2 rounded-lg hover:bg-cyan-500/10 transition-all duration-300 font-medium'
                onClick={() => setIsMenuOpen(false)}
              >
                AI Resume Review
              </Link>
              <Link 
                to='/pricing' 
                className='text-cyan-100 hover:text-cyan-300 text-sm px-3 py-2 rounded-lg hover:bg-cyan-500/10 transition-all duration-300 font-medium'
                onClick={() => setIsMenuOpen(false)}
              >
                Subscription
              </Link>
              <Link 
                to='/jobfinder' 
                className='text-cyan-100 hover:text-cyan-300 text-sm px-3 py-2 rounded-lg hover:bg-cyan-500/10 transition-all duration-300 font-medium'
                onClick={() => setIsMenuOpen(false)}
              >
                Job Finder
              </Link>
           
              {/* Mobile: Profile and Notifications */}
              <div className="flex flex-col space-y-3 pt-3 border-t border-cyan-400/20">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-white font-bold text-lg">
                    {getInitials(user.username)}
                  </div>
                  <div>
                    <div className="text-cyan-100 font-semibold">{user.username}</div>
                    <div className="text-cyan-200 text-xs">{user.email}</div>
                  </div>
                </div>
                <button 
                  onClick={() => {
                    openProfile();
                    setIsMenuOpen(false);
                  }} 
                  className="w-full text-left text-cyan-100 text-sm px-3 py-2 rounded-lg hover:bg-cyan-500/10 transition"
                >
                  View Profile
                </button>
                <button 
                  onClick={() => {
                    openSettings();
                    setIsMenuOpen(false);
                  }} 
                  className="w-full text-left text-cyan-100 text-sm px-3 py-2 rounded-lg hover:bg-cyan-500/10 transition"
                >
                  Account Settings
                </button>
                <button 
                  onClick={() => {
                    handleLogout();
                    setIsMenuOpen(false);
                  }} 
                  className="w-full px-3 py-2 rounded-full text-sm font-medium text-white bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 transition-all duration-300 shadow-lg shadow-cyan-500/25"
                >
                  Log Out
                </button>
                <div className="mt-2 bg-white/10 rounded-lg p-3 border border-cyan-400/20">
                  <h4 className="text-cyan-200 font-semibold mb-1">What's New</h4>
                  <ul className="text-cyan-100 text-xs space-y-1">
                    <li>- New AI Resume Review launched!</li>
                    <li>- Mock Interview feature improved.</li>
                    <li>- Explore trending jobs in your field.</li>
                  </ul>
                </div>
              </div>

              {/* More settings options */}
              <button
                onClick={() => {
                  navigate('/settings?tab=security');
                  setIsMenuOpen(false);
                }}
                className="w-full text-left text-cyan-100 text-sm px-3 py-2 rounded-lg hover:bg-blue-500/10 transition"
              >
                Security Settings
              </button>
              <button
                onClick={() => {
                  navigate('/settings?tab=ai');
                  setIsMenuOpen(false);
                }}
                className="w-full text-left text-cyan-100 text-sm px-3 py-2 rounded-lg hover:bg-purple-500/10 transition"
              >
                AI Preferences
              </button>
              <button
                onClick={() => {
                  navigate('/settings?tab=jobs');
                  setIsMenuOpen(false);
                }}
                className="w-full text-left text-cyan-100 text-sm px-3 py-2 rounded-lg hover:bg-green-500/10 transition"
              >
                Job Preferences
              </button>
              <button
                onClick={() => {
                  navigate('/settings?tab=notifications');
                  setIsMenuOpen(false);
                }}
                className="w-full text-left text-cyan-100 text-sm px-3 py-2 rounded-lg hover:bg-yellow-500/10 transition"
              >
                Notifications
              </button>
              <button
                onClick={() => {
                  navigate('/settings?tab=billing');
                  setIsMenuOpen(false);
                }}
                className="w-full text-left text-cyan-100 text-sm px-3 py-2 rounded-lg hover:bg-pink-500/10 transition"
              >
                Billing & Subscription
              </button>
              <button
                onClick={() => {
                  navigate('/settings?tab=integrations');
                  setIsMenuOpen(false);
                }}
                className="w-full text-left text-cyan-100 text-sm px-3 py-2 rounded-lg hover:bg-cyan-500/10 transition"
              >
                Integrations
              </button>
              <button
                onClick={() => {
                  navigate('/settings?tab=developer');
                  setIsMenuOpen(false);
                }}
                className="w-full text-left text-cyan-100 text-sm px-3 py-2 rounded-lg hover:bg-gray-500/10 transition"
              >
                Developer/API
              </button>
              {/* NEW small-screen settings */}
              <button
                onClick={() => {
                  navigate('/settings?tab=privacy');
                  setIsMenuOpen(false);
                }}
                className="w-full text-left text-cyan-100 text-sm px-3 py-2 rounded-lg hover:bg-red-500/10 transition"
              >
                Privacy & Data
              </button>
              <button
                onClick={() => {
                  navigate('/settings?tab=appearance');
                  setIsMenuOpen(false);
                }}
                className="w-full text-left text-cyan-100 text-sm px-3 py-2 rounded-lg hover:bg-indigo-500/10 transition"
              >
                Appearance & Theme
              </button>
              <button
                onClick={() => {
                  navigate('/settings?tab=support');
                  setIsMenuOpen(false);
                }}
                className="w-full text-left text-cyan-100 text-sm px-3 py-2 rounded-lg hover:bg-teal-500/10 transition"
              >
                Support & Help
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}