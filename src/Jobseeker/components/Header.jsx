import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";


const Dashboard = () => {
  const [visibleCards, setVisibleCards] = useState([]);
  const [userProfile, setUserProfile] = useState(null);
  const [dashboardStats, setDashboardStats] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch user profile data
    const fetchUserProfile = () => {
      try {
        const loggedUser = localStorage.getItem('loggedUser');
        if (loggedUser) {
          const userData = JSON.parse(loggedUser);
          setUserProfile({
            username: userData.username || 'Jobseeker',
            email: userData.email || 'jobseeker@example.com',
            title: userData.title || 'Software Engineer',
            skills: userData.skills || ['JavaScript', 'React', 'Node.js'],
            experience: userData.experience || 'Intermediate',
            subscription: userData.subscription || { plan: 'basic', status: 'active' }
          });
        }
      } catch (error) {
        console.error('Error fetching user profile:', error);
      }
    };

    // Generate mock dashboard stats
    const generateDashboardStats = () => {
      setDashboardStats({
        applications: { total: 14, thisWeek: 3, pending: 8 },
        interviews: { scheduled: 2, completed: 5, upcoming: 1 },
        resumeScore: 85,
        profileViews: 23,
        skillGaps: ['TypeScript', 'AWS', 'Docker'],
        recommendedJobs: 12,
        aiMatches: 8
      });
    };

    fetchUserProfile();
    generateDashboardStats();

    // Animation timers
    const timer1 = setTimeout(() => setVisibleCards([0]), 100);
    const timer2 = setTimeout(() => setVisibleCards([0,1,2,3,4]), 300);
    const timer3 = setTimeout(() => setVisibleCards([0,1,2,3,4,5]), 600);
    const timer4 = setTimeout(() => setVisibleCards([0,1,2,3,4,5,6]), 800);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, []);

  const isCardVisible = (type, index = null) => {
    const cardIndexMap = {
      'welcome': 0,
      'stats': 1,
      'quick': (idx) => idx + 2,
      'recent': 6,
      'insights': 7
    };

    if (type === 'quick') return visibleCards.includes(cardIndexMap.quick(index));
    return visibleCards.includes(cardIndexMap[type]);
  };

  const quickActionCards = [
    { 
      title: "AI Assistant", 
      desc: "Get career advice and interview tips", 
      color: "from-cyan-600 to-blue-600",
      icon: "🤖",
      action: () => navigate('/aiassistant')
    },
    { 
      title: "AI Resume Review", 
      desc: "Upload your CV for instant feedback", 
      color: "from-green-600 to-teal-600",
      icon: "📄",
      action: () => navigate('/airesume')
    },
    { 
      title: "Mock Interviews", 
      desc: "Practice with AI-powered interviews", 
      color: "from-yellow-600 to-orange-600",
      icon: "🎤",
      action: () => navigate('/mockinterview')
    },
    { 
      title: "Job Finder", 
      desc: "Discover personalized job matches", 
      color: "from-purple-600 to-pink-600",
      icon: "🔍",
      action: () => navigate('/jobfinder')
    },
  ];

  const recentActivities = [
    { 
      type: 'application', 
      text: 'Applied for Senior React Developer at TechCorp', 
      time: '2 hours ago',
      status: 'pending',
      icon: '📨'
    },
    { 
      type: 'interview', 
      text: 'Technical interview scheduled with Google', 
      time: 'Tomorrow at 2:00 PM',
      status: 'upcoming',
      icon: '🎯'
    },
    { 
      type: 'resume', 
      text: 'Resume score improved to 85% after AI review', 
      time: '1 day ago',
      status: 'completed',
      icon: '📊'
    },
    { 
      type: 'profile', 
      text: 'Profile viewed by 3 recruiters this week', 
      time: '2 days ago',
      status: 'update',
      icon: '👀'
    },
  ];

  const aiInsights = [
    {
      title: "Skill Gap Analysis",
      description: "Based on trending jobs in your area",
      skills: dashboardStats?.skillGaps || [],
      recommendation: "Consider learning these technologies to increase your market value"
    },
    {
      title: "Job Market Trends",
      description: "In your location and field",
      trends: ["Remote work +40%", "React jobs +25%", "AI/ML roles +60%"],
      recommendation: "Focus on remote React positions for best opportunities"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-cyan-900">
  
      {/* Main Dashboard Content */}
      <div className="p-4 pt-4 md:pt-4">
        <div className="max-w-7xl mx-auto flex flex-col gap-6">
          {/* Welcome Card with Personalization */}
          <div className={`
            bg-white/5 backdrop-blur-lg rounded-2xl shadow-2xl border border-cyan-400/20 p-4 md:p-6
            transform transition-all duration-700 ease-out
            ${isCardVisible('welcome') ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'}
          `}>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-xl md:text-2xl font-bold text-cyan-300 mb-2">
                  Welcome back, {userProfile?.username}! 👋
                </h2>
                <p className="text-cyan-100 text-opacity-90 mb-4 max-w-2xl text-sm md:text-base">
                  Your career journey is looking great! Here's what's happening with your job search today.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-cyan-600/20 text-cyan-300 rounded-full text-xs md:text-sm border border-cyan-400/30">
                    {userProfile?.title}
                  </span>
                  <span className="px-3 py-1 bg-blue-600/20 text-blue-300 rounded-full text-xs md:text-sm border border-blue-400/30">
                    {userProfile?.experience} Level
                  </span>
                  <span className={`px-3 py-1 rounded-full text-xs md:text-sm border ${
                    userProfile?.subscription?.plan === 'pro' 
                      ? 'bg-purple-600/20 text-purple-300 border-purple-400/30'
                      : 'bg-green-600/20 text-green-300 border-green-400/30'
                  }`}>
                    {userProfile?.subscription?.plan?.toUpperCase()} Plan
                  </span>
                </div>
              </div>
              {/* Profile completion - Hidden on mobile, shown on desktop */}
              <div className="mt-4 md:mt-0 hidden md:block">
                <div className="text-right">
                  <div className="text-cyan-200 text-sm">Profile Completion</div>
                  <div className="w-32 bg-white/10 rounded-full h-2 mt-1">
                    <div 
                      className="bg-gradient-to-r from-cyan-500 to-blue-500 h-2 rounded-full transition-all duration-1000"
                      style={{ width: `${dashboardStats?.resumeScore || 85}%` }}
                    ></div>
                  </div>
                  <div className="text-cyan-300 text-sm mt-1">{dashboardStats?.resumeScore || 85}% Complete</div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Overview */}
          <div className={`
            grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4
            transform transition-all duration-700 ease-out
            ${isCardVisible('stats') ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'}
          `}>
            {dashboardStats && [
              { label: "Applications", value: dashboardStats.applications.total, change: `+${dashboardStats.applications.thisWeek} this week`, color: "cyan" },
              { label: "Interviews", value: dashboardStats.interviews.scheduled, change: `${dashboardStats.interviews.upcoming} upcoming`, color: "blue" },
              { label: "AI Matches", value: dashboardStats.aiMatches, change: "Personalized for you", color: "green" },
              { label: "Profile Views", value: dashboardStats.profileViews, change: "By recruiters", color: "purple" },
            ].map((stat, index) => (
              <div 
                key={stat.label}
                className="bg-white/5 backdrop-blur-lg rounded-xl border border-cyan-400/20 p-3 md:p-4 hover:scale-105 transition-all duration-300"
              >
                <div className="text-cyan-200 text-xs md:text-sm mb-1">{stat.label}</div>
                <div className={`text-xl md:text-2xl font-bold text-${stat.color}-300 mb-1`}>{stat.value}</div>
                <div className="text-cyan-300 text-opacity-70 text-xs">{stat.change}</div>
              </div>
            ))}
          </div>

          {/* Quick Action Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickActionCards.map((card, index) => (
              <div 
                key={card.title}
                onClick={card.action}
                className={`
                  bg-white/5 backdrop-blur-lg border border-cyan-400/20 rounded-xl shadow-lg p-4 md:p-6 
                  hover:scale-105 hover:border-cyan-300/40 transition-all duration-300 cursor-pointer
                  transform transition-all duration-700 ease-out
                  ${isCardVisible('quick', index) ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'}
                  group
                `}
                style={{
                  transitionDelay: `${(index + 1) * 100}ms`
                }}
              >
                <div className="text-2xl mb-2 md:mb-3">{card.icon}</div>
                <h3 className="font-semibold text-cyan-300 mb-1 md:mb-2 group-hover:text-cyan-200 transition-colors text-sm md:text-base">
                  {card.title}
                </h3>
                <p className="text-cyan-100 text-opacity-90 text-xs md:text-sm">{card.desc}</p>
                <div className="mt-2 md:mt-3 text-cyan-400 text-xs font-medium group-hover:text-cyan-300 transition-colors">
                  Get started →
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recent Activity */}
            <div className={`
              bg-white/5 backdrop-blur-lg rounded-2xl shadow-lg border border-cyan-400/20 p-4 md:p-6
              transform transition-all duration-700 ease-out
              ${isCardVisible('recent') ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'}
            `}>
              <div className="flex items-center justify-between mb-4 md:mb-6">
                <h3 className="text-base md:text-lg font-semibold text-cyan-300">Recent Activity</h3>
                <span className="text-cyan-400 text-xs md:text-sm bg-cyan-500/10 px-2 md:px-3 py-1 rounded-full">
                  Last 7 days
                </span>
              </div>
              <div className="space-y-3 md:space-y-4">
                {recentActivities.map((activity, index) => (
                  <div 
                    key={index}
                    className="flex items-start gap-3 md:gap-4 p-2 md:p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-all duration-300 group"
                  >
                    <div className="text-lg md:text-xl mt-0.5 md:mt-1">{activity.icon}</div>
                    <div className="flex-1 min-w-0">
                      <div className="text-cyan-100 group-hover:text-cyan-50 transition-colors text-sm md:text-base line-clamp-2">
                        {activity.text}
                      </div>
                      <div className="text-cyan-300 text-opacity-70 text-xs mt-1">
                        {activity.time}
                      </div>
                    </div>
                    <div className={`px-2 py-1 rounded-full text-xs flex-shrink-0 ${
                      activity.status === 'pending' ? 'bg-yellow-500/20 text-yellow-300' :
                      activity.status === 'upcoming' ? 'bg-blue-500/20 text-blue-300' :
                      activity.status === 'completed' ? 'bg-green-500/20 text-green-300' :
                      'bg-cyan-500/20 text-cyan-300'
                    }`}>
                      {activity.status}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Insights */}
            <div className={`
              bg-white/5 backdrop-blur-lg rounded-2xl shadow-lg border border-cyan-400/20 p-4 md:p-6
              transform transition-all duration-700 ease-out
              ${isCardVisible('insights') ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'}
            `}>
              <div className="flex items-center gap-2 mb-4 md:mb-6">
                <div className="text-xl md:text-2xl">🧠</div>
                <h3 className="text-base md:text-lg font-semibold text-cyan-300">AI Career Insights</h3>
              </div>
              <div className="space-y-4 md:space-y-6">
                {aiInsights.map((insight, index) => (
                  <div key={index} className="bg-white/5 rounded-xl p-3 md:p-4 border border-cyan-400/10">
                    <h4 className="font-semibold text-cyan-200 mb-1 md:mb-2 text-sm md:text-base">{insight.title}</h4>
                    <p className="text-cyan-100 text-opacity-90 text-xs md:text-sm mb-2 md:mb-3">{insight.description}</p>
                    
                    {insight.skills && (
                      <div className="mb-2 md:mb-3">
                        <div className="text-cyan-300 text-xs md:text-sm mb-1 md:mb-2">Recommended Skills:</div>
                        <div className="flex flex-wrap gap-1 md:gap-2">
                          {insight.skills.map((skill, skillIndex) => (
                            <span 
                              key={skillIndex}
                              className="px-2 md:px-3 py-1 bg-yellow-500/20 text-yellow-300 rounded-full text-xs border border-yellow-400/30"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {insight.trends && (
                      <div className="mb-2 md:mb-3">
                        <div className="text-cyan-300 text-xs md:text-sm mb-1 md:mb-2">Market Trends:</div>
                        <div className="space-y-1">
                          {insight.trends.map((trend, trendIndex) => (
                            <div key={trendIndex} className="text-cyan-100 text-xs md:text-sm flex items-center gap-2">
                              <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-green-400 rounded-full flex-shrink-0"></div>
                              <span className="truncate">{trend}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    <div className="text-cyan-400 text-xs md:text-sm font-medium">
                      💡 {insight.recommendation}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className={`
            bg-gradient-to-r from-cyan-600/20 to-blue-600/20 backdrop-blur-lg rounded-2xl border border-cyan-400/30 p-4 md:p-6 text-center
            transform transition-all duration-700 ease-out
            ${visibleCards.includes(7) ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}
          `}>
            <h3 className="text-lg md:text-xl font-bold text-cyan-300 mb-2">Ready to accelerate your career?</h3>
            <p className="text-cyan-100 text-opacity-90 mb-3 md:mb-4 text-sm md:text-base">
              Use our AI tools to get personalized job matches and career guidance
            </p>
            <button 
              onClick={() => navigate('/jobfinder')}
              className="px-6 md:px-8 py-2 md:py-3 rounded-full bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-semibold hover:from-cyan-500 hover:to-blue-500 transition-all shadow-lg shadow-cyan-500/25 hover:scale-105 text-sm md:text-base"
            >
              Explore AI Job Matches
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;