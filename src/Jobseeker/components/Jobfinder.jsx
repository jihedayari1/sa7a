import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import jobsData from '../data/jobsData';
import jobCategories from '../data/categories';
import locations from '../data/tunisianStates';

const jobTypes = ["Full Time", "Part Time", "Contract", "Internship"];
const jobLevels = ["Beginner", "Intermediate", "Experienced"];
const salaryRanges = [
  { label: "Any", min: 0, max: Infinity },
  { label: "< 1000dt", min: 0, max: 999 },
  { label: "1000dt - 1500dt", min: 1000, max: 1500 },
  { label: "1501dt - 2000dt", min: 1501, max: 2000 },
  { label: "> 2000dt", min: 2001, max: Infinity }
];

function parseSalary(salaryStr) {
  const match = salaryStr.match(/\$([\d,]+)\s*-\s*\$([\d,]+)/);
  if (match) {
    return { min: parseInt(match[1].replace(/,/g, '')), max: parseInt(match[2].replace(/,/g, '')) };
  }
  const single = salaryStr.match(/\$([\d,]+)/);
  if (single) {
    const val = parseInt(single[1].replace(/,/g, ''));
    return { min: val, max: val };
  }
  return { min: 0, max: 0 };
}

// AI Matching Algorithm
const calculateJobMatch = (userSkills, jobRequirements, userExperience, jobLevel) => {
  if (!userSkills || userSkills.length === 0) return 0;
  
  const skillKeywords = userSkills.map(skill => skill.toLowerCase());
  const jobKeywords = jobRequirements.toLowerCase().split(/[,.\s]+/);
  
  let matchCount = 0;
  skillKeywords.forEach(skill => {
    if (jobKeywords.some(keyword => keyword.includes(skill) || skill.includes(keyword))) {
      matchCount++;
    }
  });
  
  const skillMatch = (matchCount / skillKeywords.length) * 100;
  
  // Experience level matching
  let experienceBonus = 0;
  if (userExperience === 'Experienced' && jobLevel === 'Experienced') experienceBonus = 20;
  else if (userExperience === 'Intermediate' && jobLevel === 'Intermediate') experienceBonus = 15;
  else if (userExperience === 'Beginner' && jobLevel === 'Beginner') experienceBonus = 10;
  
  return Math.min(100, skillMatch + experienceBonus);
};

export default function Jobfinder() {
  const locationObj = useLocation();
  const params = new URLSearchParams(locationObj.search);
  
  const [isVisible, setIsVisible] = useState(false);
  const [showAIMatch, setShowAIMatch] = useState(false);
  const [userProfile, setUserProfile] = useState(null);
  const [aiMatchedJobs, setAiMatchedJobs] = useState([]);
  const [showFilters, setShowFilters] = useState(false);

  const [search, setSearch] = useState(params.get('job') || "");
  const [selectedTypes, setSelectedTypes] = useState([]);
  const [selectedLevels, setSelectedLevels] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState(params.get('location') || "");
  const [selectedSalary, setSelectedSalary] = useState(salaryRanges[0]);
  const [selectedCategory, setSelectedCategory] = useState(params.get('category') || "");
  const [currentPage, setCurrentPage] = useState(1);
  const jobsPerPage = 8;

  // Fetch user profile for AI matching
  useEffect(() => {
    const fetchUserProfile = () => {
      try {
        const loggedUser = localStorage.getItem('loggedUser');
        if (loggedUser) {
          const userData = JSON.parse(loggedUser);
          setUserProfile({
            skills: userData.skills || ['JavaScript', 'React', 'Node.js', 'CSS', 'HTML'],
            experience: userData.experience || 'Intermediate',
            title: userData.title || 'Software Engineer',
            preferredLocation: userData.preferredLocation || ''
          });
        }
      } catch (error) {
        console.error('Error fetching user profile:', error);
      }
    };

    fetchUserProfile();
  }, []);

  // AI Job Matching
  const runAIMatching = () => {
    if (!userProfile) {
      alert('Please complete your profile to use AI matching');
      return;
    }

    const matchedJobs = jobsData.map(job => {
      const matchScore = calculateJobMatch(
        userProfile.skills,
        job.requirements || job.description,
        userProfile.experience,
        job.level
      );
      
      return {
        ...job,
        matchScore: Math.round(matchScore),
        matchColor: matchScore >= 80 ? 'bg-green-500' : 
                   matchScore >= 60 ? 'bg-yellow-500' : 
                   matchScore >= 40 ? 'bg-orange-500' : 'bg-red-500'
      };
    }).filter(job => job.matchScore >= 40) // Only show jobs with at least 40% match
      .sort((a, b) => b.matchScore - a.matchScore);

    setAiMatchedJobs(matchedJobs);
    setShowAIMatch(true);
    setCurrentPage(1);
  };

  useEffect(() => {
    setIsVisible(false);
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 50);
    return () => clearTimeout(timer);
  }, [locationObj.pathname]);

  // Filter jobs 
  const filteredJobs = (showAIMatch ? aiMatchedJobs : jobsData).filter(job => {
    const matchesSearch = job.name.toLowerCase().includes(search.toLowerCase());
    const matchesType = selectedTypes.length === 0 || selectedTypes.includes(job.type);
    const matchesLevel = selectedLevels.length === 0 || selectedLevels.includes(job.level);
    const matchesLocation = !selectedLocation || job.location.toLowerCase().includes(selectedLocation.toLowerCase());
    const matchesCategory = !selectedCategory || job.category === selectedCategory;
    const salary = parseSalary(job.salary);
    const matchesSalary =
      selectedSalary.label === "Any" ||
      (salary.min <= selectedSalary.max && salary.max >= selectedSalary.min);
    return matchesSearch && matchesType && matchesLevel && matchesLocation && matchesSalary && matchesCategory;
  });

  const totalJobs = filteredJobs.length;
  const totalPages = Math.ceil(totalJobs / jobsPerPage);
  const paginatedJobs = filteredJobs.slice(
    (currentPage - 1) * jobsPerPage,
    currentPage * jobsPerPage
  );

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 0);
    }
  };
  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 0);
    }
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [search, selectedTypes, selectedLevels, selectedLocation, selectedSalary, selectedCategory, showAIMatch]);

  const toggleType = (type) => {
    setSelectedTypes(selectedTypes.includes(type)
      ? selectedTypes.filter(t => t !== type)
      : [...selectedTypes, type]);
  };
  const toggleLevel = (level) => {
    setSelectedLevels(selectedLevels.includes(level)
      ? selectedLevels.filter(l => l !== level)
      : [...selectedLevels, level]);
  };
  const handleLocation = (e) => setSelectedLocation(e.target.value);
  const handleSalary = (e) => {
    const range = salaryRanges.find(r => r.label === e.target.value);
    setSelectedSalary(range || salaryRanges[0]);
  };
  const clearFilters = () => {
    setSelectedTypes([]);
    setSelectedLevels([]);
    setSelectedLocation("");
    setSelectedSalary(salaryRanges[0]);
    setSearch("");
    setSelectedCategory("");
    setShowAIMatch(false);
    setShowFilters(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-cyan-900 p-4 pt-20 md:pt-4">
      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-40 bg-gradient-to-r from-gray-800 to-blue-900 backdrop-blur-lg border-b border-cyan-400/20 p-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-cyan-300">Job Finder</h1>
            <p className="text-cyan-200 text-sm">Find your dream job</p>
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="px-4 py-2 rounded-full bg-cyan-600/20 text-cyan-300 border border-cyan-400/30 hover:bg-cyan-500/20 transition-all"
          >
            {showFilters ? 'Hide Filters' : 'Show Filters'}
          </button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 md:gap-6 w-full max-w-7xl mx-auto py-4 md:py-10 px-2 sm:px-4">
        {/* Filter Sidebar - Mobile Overlay */}
        <div className={`
          fixed md:relative inset-0 z-30 md:z-auto
          transition-all duration-300 ease-in-out
          ${showFilters ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}>
          {/* Mobile Overlay */}
          {showFilters && (
            <div 
              className="fixed inset-0 bg-black/50 md:hidden"
              onClick={() => setShowFilters(false)}
            />
          )}
          
          <aside className={`
            w-80 md:w-64 h-screen md:h-auto bg-white/5 backdrop-blur-lg rounded-xl shadow-lg p-4 md:p-6 border border-cyan-400/20
            transform transition-all duration-300 ease-in-out
            fixed md:relative top-0 left-0 z-40 md:z-auto overflow-y-auto
            ${showFilters ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
          `}>
            {/* Close button for mobile */}
            <div className="flex justify-between items-center mb-4 md:hidden">
              <h3 className="text-lg font-bold text-cyan-300">Filters</h3>
              <button
                onClick={() => setShowFilters(false)}
                className="text-cyan-300 hover:text-cyan-200 text-2xl"
              >
                ×
              </button>
            </div>

            {/* AI Matching Section */}
            <div className="mb-6 p-3 md:p-4 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-xl border border-cyan-400/30">
              <h3 className="text-base md:text-lg font-bold text-cyan-300 mb-2 flex items-center gap-2">
                <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                AI Job Match
              </h3>
              <p className="text-cyan-200 text-xs md:text-sm mb-3">
                Find jobs that match your skills
              </p>
              <button
                onClick={runAIMatching}
                className="w-full px-3 md:px-4 py-2 rounded-full bg-gradient-to-r from-green-600 to-cyan-600 text-white font-semibold hover:from-green-500 hover:to-cyan-500 transition-all shadow-lg shadow-green-500/25 text-sm md:text-base"
              >
                {showAIMatch ? 'Update AI Match' : 'Find My Matches'}
              </button>
              {showAIMatch && (
                <button
                  onClick={() => setShowAIMatch(false)}
                  className="w-full mt-2 px-3 md:px-4 py-2 rounded-full bg-white/10 text-cyan-200 border border-cyan-400/30 hover:bg-cyan-500/10 transition-all text-sm md:text-base"
                >
                  Show All Jobs
                </button>
              )}
            </div>

            <h3 className="text-base md:text-lg font-bold text-cyan-300 mb-3 md:mb-4">Filter Jobs</h3>
            
            {/* User Profile Summary */}
            {userProfile && (
              <div className="mb-4 p-2 md:p-3 bg-white/5 rounded-lg border border-cyan-400/10">
                <h4 className="text-cyan-200 font-semibold text-xs md:text-sm mb-1 md:mb-2">Your Profile</h4>
                <p className="text-cyan-300 text-xs">{userProfile.title}</p>
                <p className="text-cyan-300 text-xs">{userProfile.experience} Level</p>
                <div className="flex flex-wrap gap-1 mt-1 md:mt-2">
                  {userProfile.skills.slice(0, 3).map(skill => (
                    <span key={skill} className="text-xs bg-cyan-600/20 text-cyan-300 px-1 md:px-2 py-1 rounded">
                      {skill}
                    </span>
                  ))}
                  {userProfile.skills.length > 3 && (
                    <span className="text-xs text-cyan-400">+{userProfile.skills.length - 3} more</span>
                  )}
                </div>
              </div>
            )}

            <div className="mb-4 md:mb-6">
              <h4 className="text-cyan-200 font-semibold text-sm mb-2">Type</h4>
              <div className="flex flex-wrap gap-1 md:gap-2">
                {jobTypes.map((type, index) => (
                  <button
                    key={type}
                    onClick={() => toggleType(type)}
                    className={`px-2 md:px-4 py-1 rounded-full text-xs md:text-sm font-medium border transition-all duration-200 ${
                      selectedTypes.includes(type)
                        ? "bg-cyan-600 text-white border-cyan-400"
                        : "bg-white/10 text-cyan-200 border-cyan-400/30 hover:bg-cyan-500/10"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-4 md:mb-6">
              <h4 className="text-cyan-200 font-semibold text-sm mb-2">Level</h4>
              <div className="flex flex-wrap gap-1 md:gap-2">
                {jobLevels.map((level, index) => (
                  <button
                    key={level}
                    onClick={() => toggleLevel(level)}
                    className={`px-2 md:px-4 py-1 rounded-full text-xs md:text-sm font-medium border transition-all duration-200 ${
                      selectedLevels.includes(level)
                        ? "bg-blue-600 text-white border-blue-400"
                        : "bg-white/10 text-blue-200 border-blue-400/30 hover:bg-blue-500/10"
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-4 md:mb-6">
              <h4 className="text-cyan-200 font-semibold text-sm mb-2">Category</h4>
              <select
                value={selectedCategory}
                onChange={e => setSelectedCategory(e.target.value)}
                className="w-full px-3 md:px-4 py-2 rounded-full bg-white/10 text-cyan-200 border border-cyan-400/30 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all text-sm md:text-base"
              >
                <option value="" className="bg-gray-900 text-cyan-200">Any</option>
                {jobCategories.map(cat => (
                  <option 
                    key={cat} 
                    value={cat}
                    className="bg-gray-900 text-cyan-200 hover:bg-cyan-600"
                  >
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-4 md:mb-6">
              <h4 className="text-cyan-200 font-semibold text-sm mb-2">Salary Range</h4>
              <select
                value={selectedSalary.label}
                onChange={handleSalary}
                className="w-full px-3 md:px-4 py-2 rounded-full bg-white/10 text-cyan-200 border border-cyan-400/30 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all text-sm md:text-base"
              >
                {salaryRanges.map(range => (
                  <option 
                    key={range.label} 
                    value={range.label}
                    className="bg-gray-900 text-cyan-200 hover:bg-cyan-600"
                  >
                    {range.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-4 md:mb-6">
              <h4 className="text-cyan-200 font-semibold text-sm mb-2">Location</h4>
              <div className="max-h-32 md:max-h-40 overflow-y-auto flex flex-col gap-1 md:gap-2 pr-1">
                {locations.map((loc, index) => (
                  <button
                    key={loc}
                    onClick={() => setSelectedLocation(loc)}
                    className={`w-full text-left px-3 md:px-4 py-1 md:py-2 rounded-full text-xs md:text-sm font-medium border transition-all duration-200 ${
                      selectedLocation === loc
                        ? "bg-cyan-600 text-white border-cyan-400"
                        : "bg-white/10 text-cyan-200 border-cyan-400/30 hover:bg-cyan-500/10"
                    }`}
                  >
                    {loc}
                  </button>
                ))}
              </div>
            </div>
           
            <button
              onClick={clearFilters}
              className="w-full px-3 md:px-4 py-2 rounded-full bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-semibold hover:from-cyan-500 hover:to-blue-500 transition-all shadow-lg shadow-cyan-500/25 text-sm md:text-base"
            >
              Clear Filters
            </button>
          </aside>
        </div>

        <main className="flex-1">
          {/* Search Bar & AI Status */}
          <div className={`
            mb-4 md:mb-6 flex flex-col sm:flex-row items-center gap-3
            transform transition-all duration-700 ease-out
            ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'}
          `} style={{ transitionDelay: '100ms' }}>
            <div className="flex-1 flex flex-col sm:flex-row gap-2 md:gap-3 w-full">
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search jobs by name..."
                className="w-full sm:flex-1 px-3 md:px-4 py-2 md:py-3 rounded-full bg-white/10 text-cyan-100 border border-cyan-400/30 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all text-sm md:text-base"
              />
              <button
                className="px-4 md:px-6 py-2 md:py-3 rounded-full bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-semibold hover:from-cyan-500 hover:to-blue-500 transition-all text-sm md:text-base"
                onClick={() => {}}
              >
                Search
              </button>
            </div>
            
            {showAIMatch && (
              <div className="px-3 md:px-4 py-1 md:py-2 bg-green-500/20 border border-green-400/30 rounded-full">
                <span className="text-green-300 text-xs md:text-sm font-semibold">
                  🤖 AI - {aiMatchedJobs.length} matches
                </span>
              </div>
            )}
          </div>

          {/* Job List */}
          <div className="space-y-4 md:space-y-6">
            {paginatedJobs.length === 0 && (
              <div className={`
                text-center text-cyan-200 py-8 md:py-10
                transform transition-all duration-700 ease-out
                ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'}
              `} style={{ transitionDelay: '200ms' }}>
                No jobs found.
              </div>
            )}
            {paginatedJobs.map((job, index) => (
              <div 
                key={job.id} 
                className={`
                  bg-white/5 backdrop-blur-lg rounded-xl shadow-lg border border-cyan-400/20 p-4 md:p-6 flex flex-col
                  transform transition-all duration-700 ease-out
                  ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'}
                `}
                style={{
                  transitionDelay: `${200 + (index * 100)}ms`
                }}
              >
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-2">
                    <h2 className="text-lg md:text-xl font-bold text-cyan-300 mb-1">{job.name}</h2>
                    {showAIMatch && job.matchScore && (
                      <div className="flex items-center gap-2 mb-2 sm:mb-0">
                        <div className={`w-2 h-2 md:w-3 md:h-3 rounded-full ${job.matchColor}`}></div>
                        <span className="text-cyan-200 text-xs md:text-sm font-semibold">
                          {job.matchScore}% Match
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="text-xs md:text-sm text-cyan-200 mb-1">{job.company}</div>
                  <div className="text-xs md:text-sm text-cyan-200 mb-2">{job.location}</div>
                  <p className="text-cyan-100 text-opacity-90 text-xs md:text-sm mb-2 line-clamp-2">
                    {job.description}
                  </p>
                  <div className="flex flex-wrap gap-2 text-xs mb-2">
                    <span className="bg-cyan-600/20 text-cyan-300 px-2 py-1 rounded-full">{job.type}</span>
                    <span className="bg-blue-600/20 text-blue-300 px-2 py-1 rounded-full">{job.level}</span>
                    <span className="bg-white/10 text-cyan-200 px-2 py-1 rounded-full">{job.salary}</span>
                    <span className="bg-white/10 text-cyan-200 px-2 py-1 rounded-full">Posted {job.posted}</span>
                  </div>
                  
                  {/* AI Match Insights */}
                  {showAIMatch && job.matchScore >= 60 && (
                    <div className="mt-2 p-2 md:p-3 bg-green-500/10 border border-green-400/20 rounded-lg">
                      <p className="text-green-300 text-xs md:text-sm font-semibold mb-1">🎯 Great Match!</p>
                      <p className="text-green-200 text-xs">
                        This job strongly aligns with your skills in {userProfile?.skills.slice(0, 2).join(', ')}
                      </p>
                    </div>
                  )}
                </div>
                <div className="mt-3 flex flex-col sm:flex-row gap-2">
                  <button className="px-4 md:px-6 py-2 rounded-full bg-gradient-to-r from-cyan-700 to-blue-700 text-white font-semibold hover:from-cyan-500 hover:to-blue-500 transition-all shadow-lg shadow-cyan-500/25 text-sm md:text-base flex-1">
                    View Details
                  </button>
                  <button className="px-4 md:px-6 py-2 rounded-full bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-semibold hover:from-cyan-500 hover:to-blue-500 transition-all shadow-lg shadow-cyan-500/25 text-sm md:text-base flex-1">
                    Apply
                  </button>
                </div>
              </div>
            ))}
          </div>
        
          {totalPages > 1 && (
            <div className={`
              flex justify-center items-center mt-6 md:mt-10 gap-3 md:gap-4
              transform transition-all duration-700 ease-out
              ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'}
            `} style={{ transitionDelay: '500ms' }}>
              <button
                onClick={handlePrevPage}
                disabled={currentPage === 1}
                className={`px-4 md:px-6 py-2 rounded-full font-semibold transition-all shadow-lg shadow-cyan-500/25 text-sm md:text-base
                  ${currentPage === 1
                    ? "bg-gray-700 text-cyan-300 cursor-not-allowed"
                    : "bg-gradient-to-r from-cyan-600 to-blue-600 text-white hover:from-cyan-500 hover:to-blue-500"}
                `}
              >
                Previous
              </button>
              <span className="text-cyan-200 font-medium text-sm md:text-base">
                Page {currentPage} of {totalPages}
              </span>
              <button
                onClick={handleNextPage}
                disabled={currentPage === totalPages}
                className={`px-4 md:px-6 py-2 rounded-full font-semibold transition-all shadow-lg shadow-cyan-500/25 text-sm md:text-base
                  ${currentPage === totalPages
                    ? "bg-gray-700 text-cyan-300 cursor-not-allowed"
                    : "bg-gradient-to-r from-cyan-600 to-blue-600 text-white hover:from-cyan-500 hover:to-blue-500"}
                `}
              >
                Next
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}