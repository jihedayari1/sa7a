import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export default function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch user data from localStorage
    const fetchUserData = () => {
      try {
        const loggedUser = localStorage.getItem('loggedUser');
        
        if (loggedUser) {
          const userData = JSON.parse(loggedUser);
          setUser(userData);
        } else {
          // Fallback to default data if no user found
          setUser({
            username: 'Jobseeker Name',
            email: 'jobseeker@example.com',
            title: 'Software Engineer | Remote',
            applications: 14,
            interviews: 3,
            savedJobs: 22
          });
        }
      } catch (error) {
        console.error('Error fetching user data:', error);
        // Fallback data
        setUser({
          username: 'Jobseeker Name',
          email: 'jobseeker@example.com',
          title: 'Software Engineer | Remote',
          applications: 14,
          interviews: 3,
          savedJobs: 22
        });
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);

  const getInitials = (name) => {
    if (!name) return 'JS';
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0, x: 100 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
        when: "beforeChildren",
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col lg:flex-row gap-6">
        <section className="flex-1 bg-gradient-to-br from-gray-900 via-blue-900 to-cyan-900 rounded-2xl p-6 border border-cyan-400/20 backdrop-blur-lg">
          <div className="flex items-center justify-center h-40">
            <div className="text-cyan-200 animate-pulse">Loading profile...</div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="flex flex-col lg:flex-row gap-6 p-4"
    >
      {/* Left Column - Main Profile Info */}
      <motion.section
        variants={itemVariants}
        className="flex-1 bg-gradient-to-br from-gray-900 via-blue-900 to-cyan-900 rounded-2xl p-6 border border-cyan-400/20 backdrop-blur-lg"
      >
        <div className="flex items-center gap-5 mb-6">
          <motion.div
            variants={cardVariants}
            className="w-20 h-20 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white text-2xl font-bold"
          >
            {getInitials(user?.username)}
          </motion.div>
          <motion.div variants={itemVariants}>
            <h2 className="text-cyan-100 text-xl font-semibold">
              {user?.username || 'Jobseeker Name'}
            </h2>
            <p className="text-cyan-200 text-sm">
              {user?.email || 'jobseeker@example.com'}
            </p>
            <p className="text-cyan-300/80 text-xs mt-1">
              {user?.title || 'Software Engineer | Remote'}
            </p>
            {user?.subscription && (
              <div className="mt-1">
                <span className={`px-2 py-1 rounded-full text-xs ${
                  user.subscription.status === 'active' 
                    ? 'bg-green-500/20 text-green-300 border border-green-500/30' 
                    : 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30'
                }`}>
                  {user.subscription.plan} • {user.subscription.status}
                </span>
              </div>
            )}
          </motion.div>
        </div>
        
        <motion.div variants={itemVariants} className="grid sm:grid-cols-3 gap-4">
          <div className="bg-white/5 rounded-xl p-4 border border-cyan-400/10">
            <div className="text-cyan-200 text-xs uppercase tracking-wide">Applications</div>
            <div className="text-cyan-100 text-2xl font-bold mt-1">
              {user?.applications || 14}
            </div>
          </div>
          <div className="bg-white/5 rounded-xl p-4 border border-cyan-400/10">
            <div className="text-cyan-200 text-xs uppercase tracking-wide">Interviews</div>
            <div className="text-cyan-100 text-2xl font-bold mt-1">
              {user?.interviews || 3}
            </div>
          </div>
          <div className="bg-white/5 rounded-xl p-4 border border-cyan-400/10">
            <div className="text-cyan-200 text-xs uppercase tracking-wide">Saved Jobs</div>
            <div className="text-cyan-100 text-2xl font-bold mt-1">
              {user?.savedJobs || 22}
            </div>
          </div>
        </motion.div>
        
        <motion.div variants={itemVariants} className="mt-6 flex gap-3">
          <button 
            onClick={() => navigate('/settings?tab=profile')}
            className="px-5 py-2 rounded-full bg-gradient-to-r from-cyan-600 to-blue-600 text-white text-sm hover:from-cyan-500 hover:to-blue-500 transition-all duration-300 hover:scale-105"
          >
            Edit Profile
          </button>
          <button 
            onClick={() => navigate('/settings')}
            className="px-5 py-2 rounded-full border border-cyan-400/30 text-cyan-100 text-sm hover:bg-cyan-500/10 transition-all duration-300 hover:scale-105"
          >
            Settings
          </button>
        </motion.div>
      </motion.section>

      {/* Right Column - Profile Card & Additional Info */}
      <motion.section
        variants={itemVariants}
        className="lg:w-96 flex flex-col gap-6"
      >
        {/* Profile Card */}
        <motion.div
          variants={cardVariants}
          className="bg-gradient-to-br from-purple-900 via-blue-900 to-cyan-900 rounded-2xl p-6 border border-cyan-400/20 backdrop-blur-lg"
        >
          <div className="text-center mb-6">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-cyan-400 to-purple-600 flex items-center justify-center text-white text-3xl font-bold mx-auto mb-4 border-4 border-white/20">
              {getInitials(user?.username)}
            </div>
            <h3 className="text-cyan-100 text-xl font-bold mb-2">
              {user?.username || 'Jobseeker Name'}
            </h3>
            <p className="text-cyan-300 text-sm mb-4">
              {user?.title || 'Software Engineer'}
            </p>
            <div className="flex justify-center gap-3">
              <div className="text-center">
                <div className="text-cyan-100 text-lg font-bold">{user?.applications || 14}</div>
                <div className="text-cyan-300 text-xs">Applied</div>
              </div>
              <div className="text-center">
                <div className="text-cyan-100 text-lg font-bold">{user?.interviews || 3}</div>
                <div className="text-cyan-300 text-xs">Interviews</div>
              </div>
              <div className="text-center">
                <div className="text-cyan-100 text-lg font-bold">{user?.savedJobs || 22}</div>
                <div className="text-cyan-300 text-xs">Saved</div>
              </div>
            </div>
          </div>
          
          <div className="space-y-3">
            <button 
              onClick={() => navigate('/jobfinder')}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-semibold hover:from-cyan-500 hover:to-blue-500 transition-all duration-300 hover:scale-105 shadow-lg shadow-cyan-500/25"
            >
              Find Jobs
            </button>
            <button 
              onClick={() => navigate('/airesume')}
              className="w-full py-3 rounded-xl border border-cyan-400/30 text-cyan-100 font-semibold hover:bg-cyan-500/10 transition-all duration-300 hover:scale-105"
            >
              AI Resume Review
            </button>
          </div>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          variants={cardVariants}
          className="bg-gradient-to-br from-gray-900 via-blue-900 to-cyan-900 rounded-2xl p-6 border border-cyan-400/20 backdrop-blur-lg"
        >
          <h3 className="text-cyan-100 font-semibold mb-4 flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Recent Activity
          </h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-all duration-300 cursor-pointer">
              <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <div className="text-cyan-100 text-sm">Application sent to Google</div>
                <div className="text-cyan-300 text-xs">2 hours ago</div>
              </div>
            </div>
            
            <div className="flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-all duration-300 cursor-pointer">
              <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center">
                <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <div>
                <div className="text-cyan-100 text-sm">Profile viewed by recruiter</div>
                <div className="text-cyan-300 text-xs">5 hours ago</div>
              </div>
            </div>
            
            <div className="flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-all duration-300 cursor-pointer">
              <div className="w-8 h-8 rounded-full bg-yellow-500/20 flex items-center justify-center">
                <svg className="w-4 h-4 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <div className="text-cyan-100 text-sm">Interview scheduled with Meta</div>
                <div className="text-cyan-300 text-xs">1 day ago</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Skills & Progress */}
        <motion.div
          variants={cardVariants}
          className="bg-gradient-to-br from-gray-900 via-blue-900 to-cyan-900 rounded-2xl p-6 border border-cyan-400/20 backdrop-blur-lg"
        >
          <h3 className="text-cyan-100 font-semibold mb-4 flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Profile Strength
          </h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-cyan-200 text-sm mb-2">
                <span>Resume</span>
                <span>85%</span>
              </div>
              <div className="w-full bg-white/10 rounded-full h-2">
                <div className="bg-gradient-to-r from-cyan-500 to-blue-500 h-2 rounded-full" style={{ width: '85%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-cyan-200 text-sm mb-2">
                <span>Skills</span>
                <span>70%</span>
              </div>
              <div className="w-full bg-white/10 rounded-full h-2">
                <div className="bg-gradient-to-r from-cyan-500 to-blue-500 h-2 rounded-full" style={{ width: '70%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-cyan-200 text-sm mb-2">
                <span>Experience</span>
                <span>90%</span>
              </div>
              <div className="w-full bg-white/10 rounded-full h-2">
                <div className="bg-gradient-to-r from-cyan-500 to-blue-500 h-2 rounded-full" style={{ width: '90%' }}></div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.section>
    </motion.div>
  );
}