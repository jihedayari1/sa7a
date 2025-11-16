import React, { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const aiQuestions = [
  { key: 'name', label: 'What is your full name?' },
  { key: 'email', label: 'What is your email address?' },
  { key: 'phone', label: 'What is your phone number?' },
  { key: 'summary', label: 'Write a short professional summary about yourself.' },
  { key: 'skills', label: 'List your key skills (comma separated).' },
  { key: 'experience', label: 'Describe your most recent job experience.' },
  { key: 'education', label: 'What is your highest education?' },
  { key: 'projects', label: 'Mention any notable projects.' }
];

export default function Resume() {
  const [file, setFile] = useState(null)
  const [review, setReview] = useState('')
  const [loading, setLoading] = useState(false)
  const [aiMode, setAiMode] = useState(false)
  const [aiStep, setAiStep] = useState(0)
  const [aiAnswers, setAiAnswers] = useState({})
  const [aiResume, setAiResume] = useState('')
  const [isVisible, setIsVisible] = useState(false)
  const location = useLocation()

  useEffect(() => {
    // Reset animation state when route changes
    setIsVisible(false);
    
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 50);

    return () => clearTimeout(timer);
  }, [location.pathname]);

  const handleFileChange = (e) => {
    setFile(e.target.files[0])
    setReview('')
  }

  const handleReview = () => {
    setLoading(true)
    setTimeout(() => {
      setReview('Your resume is well structured. Consider adding more quantifiable achievements and tailoring your skills to the job description for better results.')
      setLoading(false)
    }, 1500)
  }

  const startAiResume = () => {
    setAiMode(true)
    setAiStep(0)
    setAiAnswers({})
    setAiResume('')
  }

  const handleAiAnswer = (e) => {
    setAiAnswers({ ...aiAnswers, [aiQuestions[aiStep].key]: e.target.value })
  }

  const nextAiStep = () => {
    if (aiStep < aiQuestions.length - 1) {
      setAiStep(aiStep + 1)
    } else {
      setLoading(true)
      setTimeout(() => {
        setAiResume(
          `Name: ${aiAnswers.name || ''}\nEmail: ${aiAnswers.email || ''}\nPhone: ${aiAnswers.phone || ''}\n\nSummary:\n${aiAnswers.summary || ''}\n\nSkills:\n${aiAnswers.skills || ''}\n\nExperience:\n${aiAnswers.experience || ''}\n\nEducation:\n${aiAnswers.education || ''}\n\nProjects:\n${aiAnswers.projects || ''}\n\n---\nThis is your AI-generated resume. You can copy and use it, or download as PDF (feature coming soon).`
        )
        setLoading(false)
      }, 1200)
    }
  }

  const resetAiResume = () => {
    setAiMode(false)
    setAiStep(0)
    setAiAnswers({})
    setAiResume('')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-cyan-900 p-4 pt-20 md:pt-4">
      {/* Mobile Header - Only visible on small screens */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-40 bg-gradient-to-r from-gray-800 to-blue-900 backdrop-blur-lg border-b border-cyan-400/20 p-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-cyan-300">AI Resume Review</h1>
            <p className="text-cyan-200 text-sm">Enhance your resume with AI</p>
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto py-6 md:py-10 px-2 md:px-4">
        <h2 className={`
          text-xl md:text-2xl font-bold text-cyan-300 mb-4 md:mb-6 text-center
          transform transition-all duration-700 ease-out
          ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'}
        `}>
          Let Us Review Your Resume
        </h2>
        
        <div className="flex flex-col items-center gap-4">
          {/* Resume Review Section */}
          {!aiMode && (
            <>
              <div className={`
                w-full
                transform transition-all duration-700 ease-out
                ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'}
              `} style={{ transitionDelay: '100ms' }}>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileChange}
                  className="w-full px-3 md:px-4 py-2 md:py-3 rounded-full bg-white/10 text-cyan-100 border border-cyan-400/30 focus:outline-none focus:ring-2 focus:ring-cyan-400 text-sm md:text-base"
                />
                {file && (
                  <p className="text-cyan-200 text-xs md:text-sm mt-2 text-center">
                    Selected: {file.name}
                  </p>
                )}
              </div>
              
              <div className={`
                flex flex-col sm:flex-row gap-3 w-full sm:w-auto
                transform transition-all duration-700 ease-out
                ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'}
              `} style={{ transitionDelay: '200ms' }}>
                <button
                  className="px-6 md:px-8 py-2 md:py-3 rounded-full bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-semibold hover:from-cyan-500 hover:to-blue-500 transition-all shadow-lg shadow-cyan-500/25 text-sm md:text-base flex-1 sm:flex-none"
                  onClick={handleReview}
                  disabled={!file || loading}
                >
                  {loading ? 'Reviewing...' : 'Review Resume'}
                </button>
                <button
                  className="px-6 md:px-8 py-2 md:py-3 rounded-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold hover:from-blue-500 hover:to-cyan-500 transition-all shadow-lg shadow-cyan-500/25 text-sm md:text-base flex-1 sm:flex-none"
                  onClick={startAiResume}
                >
                  Create with AI
                </button>
              </div>
              
              {review && (
                <div className={`
                  mt-4 md:mt-6 bg-white/5 rounded-xl p-3 md:p-4 text-cyan-100 shadow-lg w-full
                  transform transition-all duration-700 ease-out
                  ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'}
                `} style={{ transitionDelay: '400ms' }}>
                  <h3 className="text-cyan-300 font-semibold mb-2 text-sm md:text-base">AI Feedback:</h3>
                  <p className="text-sm md:text-base">{review}</p>
                </div>
              )}
            </>
          )}
          
          {/* AI Resume Creation Section */}
          {aiMode && (
            <div className="w-full flex flex-col items-center">
              {!aiResume ? (
                <>
                  <div className={`
                    mb-4 w-full
                    transform transition-all duration-700 ease-out
                    ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'}
                  `} style={{ transitionDelay: '100ms' }}>
                    <label className="block text-cyan-200 font-semibold mb-2 text-sm md:text-base">
                      {aiStep + 1}. {aiQuestions[aiStep].label}
                    </label>
                    {aiQuestions[aiStep].key === 'summary' || 
                     aiQuestions[aiStep].key === 'experience' || 
                     aiQuestions[aiStep].key === 'projects' ? (
                      <textarea
                        value={aiAnswers[aiQuestions[aiStep].key] || ''}
                        onChange={handleAiAnswer}
                        rows="4"
                        className="w-full px-3 md:px-4 py-2 md:py-3 rounded-xl bg-white/10 text-cyan-100 border border-cyan-400/30 focus:outline-none focus:ring-2 focus:ring-cyan-400 text-sm md:text-base resize-none"
                        placeholder={`Enter your ${aiQuestions[aiStep].key}...`}
                      />
                    ) : (
                      <input
                        type="text"
                        value={aiAnswers[aiQuestions[aiStep].key] || ''}
                        onChange={handleAiAnswer}
                        className="w-full px-3 md:px-4 py-2 md:py-3 rounded-full bg-white/10 text-cyan-100 border border-cyan-400/30 focus:outline-none focus:ring-2 focus:ring-cyan-400 text-sm md:text-base"
                        placeholder={`Enter your ${aiQuestions[aiStep].key}...`}
                      />
                    )}
                    <div className="text-cyan-400 text-xs mt-2 text-right">
                      Step {aiStep + 1} of {aiQuestions.length}
                    </div>
                  </div>
                  
                  <div className={`
                    flex flex-col sm:flex-row gap-3 w-full sm:w-auto
                    transform transition-all duration-700 ease-out
                    ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'}
                  `} style={{ transitionDelay: '200ms' }}>
                    <button
                      className="px-6 md:px-8 py-2 md:py-3 rounded-full bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-semibold hover:from-cyan-500 hover:to-blue-500 transition-all shadow-lg shadow-cyan-500/25 text-sm md:text-base flex-1 sm:flex-none"
                      onClick={nextAiStep}
                      disabled={loading || !(aiAnswers[aiQuestions[aiStep].key] && aiAnswers[aiQuestions[aiStep].key].trim())}
                    >
                      {aiStep < aiQuestions.length - 1 ? 'Next' : loading ? 'Generating...' : 'Generate Resume'}
                    </button>
                    <button
                      className="px-6 md:px-8 py-2 md:py-3 rounded-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold hover:from-blue-500 hover:to-cyan-500 transition-all shadow-lg shadow-cyan-500/25 text-sm md:text-base flex-1 sm:flex-none"
                      onClick={resetAiResume}
                    >
                      Cancel
                    </button>
                  </div>
                </>
              ) : (
                <div className={`
                  mt-4 md:mt-6 w-full bg-white/5 rounded-xl p-3 md:p-4 text-cyan-100 shadow-lg
                  transform transition-all duration-700 ease-out
                  ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'}
                `} style={{ transitionDelay: '100ms' }}>
                  <h3 className="text-cyan-300 font-semibold mb-2 text-sm md:text-base">Your AI-Generated Resume:</h3>
                  <pre className="whitespace-pre-wrap text-cyan-100 text-xs md:text-sm bg-white/5 p-3 rounded-lg overflow-auto max-h-96">
                    {aiResume}
                  </pre>
                  <div className="flex flex-col sm:flex-row gap-3 mt-4">
                    <button
                      className="px-6 md:px-8 py-2 md:py-3 rounded-full bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-semibold hover:from-cyan-500 hover:to-blue-500 transition-all shadow-lg shadow-cyan-500/25 text-sm md:text-base flex-1"
                      onClick={() => navigator.clipboard.writeText(aiResume)}
                    >
                      Copy to Clipboard
                    </button>
                    <button
                      className="px-6 md:px-8 py-2 md:py-3 rounded-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold hover:from-blue-500 hover:to-cyan-500 transition-all shadow-lg shadow-cyan-500/25 text-sm md:text-base flex-1"
                      onClick={resetAiResume}
                    >
                      Create Another
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
          
          {/* Other Features Section */}
          <div className={`
            mt-8 md:mt-10 w-full
            transform transition-all duration-700 ease-out
            ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'}
          `} style={{ transitionDelay: '500ms' }}>
            <h3 className="text-cyan-300 font-semibold mb-3 md:mb-4 text-center text-lg md:text-xl">Other AI Resume Features</h3>
            <ul className="grid grid-cols-1 gap-3 md:gap-4">
              {[
                { 
                  title: "ATS Optimization", 
                  desc: "Get tips to make your resume pass automated screening systems." 
                },
                { 
                  title: "Tailored Resume", 
                  desc: "Generate resumes for specific job titles or companies." 
                },
                { 
                  title: "Skill Gap Analysis", 
                  desc: "Discover missing skills for your target roles." 
                },
                { 
                  title: "Instant Formatting", 
                  desc: "Choose from modern resume templates (coming soon)." 
                }
              ].map((feature, index) => (
                <li 
                  key={feature.title}
                  className={`
                    bg-white/5 rounded-xl p-3 md:p-4 text-cyan-100 border border-cyan-400/20 shadow
                    transform transition-all duration-700 ease-out
                    ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'}
                  `}
                  style={{
                    transitionDelay: `${500 + (index * 100)}ms`
                  }}
                >
                  <span className="font-bold text-cyan-300 text-sm md:text-base">{feature.title}:</span> 
                  <span className="text-xs md:text-sm ml-1">{feature.desc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}