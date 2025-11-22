import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DEMO_EMPLOYEES } from './EmployeeMoodGrid';
import { 
  analyzeWorkforce, 
  findRedistributionOpportunities,
  generateVacationRecommendations,
  generateExecutiveSummary
} from '../utils/burnoutAnalysis';
import { generateAIOrchestrationReportWithLLM } from '../utils/aiOrchestrator';

export default function BurnoutAnalysisDashboard() {
  const navigate = useNavigate();
  const [selectedTab, setSelectedTab] = useState('overview');
  const [aiReport, setAiReport] = useState(null);
  const [isLoadingAI, setIsLoadingAI] = useState(false);
  const [useAIAnalysis, setUseAIAnalysis] = useState(false);
  
  const workforceAnalysis = useMemo(() => analyzeWorkforce(DEMO_EMPLOYEES), []);
  const redistributionOpportunities = useMemo(() => 
    findRedistributionOpportunities(workforceAnalysis), [workforceAnalysis]
  );
  const vacationRecommendations = useMemo(() => 
    generateVacationRecommendations(workforceAnalysis), [workforceAnalysis]
  );
  const executiveSummary = useMemo(() => 
    generateExecutiveSummary(workforceAnalysis), [workforceAnalysis]
  );

  // Load AI analysis
  const loadAIAnalysis = async () => {
    setIsLoadingAI(true);
    try {
      const report = await generateAIOrchestrationReportWithLLM(DEMO_EMPLOYEES);
      setAiReport(report);
      setUseAIAnalysis(true);
    } catch (error) {
      console.error('Failed to load AI analysis:', error);
    } finally {
      setIsLoadingAI(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <header className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-cyan-400/20">
              <span className="text-xs tracking-wide text-cyan-300">🤖 AI-Powered Wellness Analysis</span>
            </div>
            <h1 className="mt-4 text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-emerald-400">
              Burnout & Workload Intelligence
            </h1>
            <p className="mt-3 text-cyan-100/80 max-w-2xl text-sm sm:text-base">
              Data-driven insights to prevent burnout and optimize team wellness
            </p>
          </div>
          <button
            onClick={loadAIAnalysis}
            disabled={isLoadingAI}
            className={`px-6 py-3 rounded-xl font-semibold text-white shadow-lg transition-all ${
              isLoadingAI 
                ? 'bg-gray-500/50 cursor-not-allowed' 
                : 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 hover:shadow-xl hover:scale-105'
            }`}
          >
            {isLoadingAI ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                </svg>
                Analyzing...
              </span>
            ) : useAIAnalysis ? (
              '🔄 Refresh Analysis'
            ) : (
              '🧠 Generate AI Report'
            )}
          </button>
        </div>
      </header>

      {/* Executive Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-gradient-to-br from-emerald-500/20 to-emerald-600/10 border border-emerald-400/30 rounded-2xl p-5">
          <div className="text-3xl font-bold text-emerald-300">{workforceAnalysis.healthy}</div>
          <div className="text-sm text-emerald-200/80 mt-1">Healthy Employees</div>
          <div className="text-xs text-emerald-300/60 mt-2">
            {((workforceAnalysis.healthy / workforceAnalysis.total) * 100).toFixed(0)}% of workforce
          </div>
        </div>

        <div className="bg-gradient-to-br from-amber-500/20 to-amber-600/10 border border-amber-400/30 rounded-2xl p-5">
          <div className="text-3xl font-bold text-amber-300">{workforceAnalysis.warning}</div>
          <div className="text-sm text-amber-200/80 mt-1">Warning Zone</div>
          <div className="text-xs text-amber-300/60 mt-2">
            Elevated burnout risk
          </div>
        </div>

        <div className="bg-gradient-to-br from-red-500/20 to-red-600/10 border border-red-400/30 rounded-2xl p-5">
          <div className="text-3xl font-bold text-red-300">{workforceAnalysis.critical}</div>
          <div className="text-sm text-red-200/80 mt-1">Critical Cases</div>
          <div className="text-xs text-red-300/60 mt-2">
            Require immediate intervention
          </div>
        </div>

        <div className="bg-gradient-to-br from-cyan-500/20 to-cyan-600/10 border border-cyan-400/30 rounded-2xl p-5">
          <div className="text-3xl font-bold text-cyan-300">{executiveSummary.overallHealthScore}</div>
          <div className="text-sm text-cyan-200/80 mt-1">Health Score</div>
          <div className="text-xs text-cyan-300/60 mt-2">
            Overall workforce wellness
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {[
          { id: 'overview', label: '📊 Overview', icon: '📊' },
          { id: 'critical', label: '🚨 Critical Cases', icon: '🚨' },
          { id: 'workload', label: '⚖️ Workload Equity', icon: '⚖️' },
          { id: 'vacation', label: '🏖️ Vacation Needs', icon: '🏖️' },
          { id: 'meetings', label: '📅 Meeting Optimization', icon: '📅' },
          { id: 'warnings', label: '⚠️ Early Warnings', icon: '⚠️' },
          { id: 'departments', label: '🏢 Departments', icon: '🏢' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setSelectedTab(tab.id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
              selectedTab === tab.id
                ? 'bg-cyan-500/30 text-cyan-200 border border-cyan-400/50'
                : 'bg-white/5 text-cyan-300/70 border border-cyan-400/20 hover:bg-white/10'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* AI Report Banner */}
      {aiReport && (
        <div className="mb-6 bg-gradient-to-r from-purple-500/20 to-pink-500/20 border-2 border-purple-400/40 rounded-2xl p-6">
          <div className="flex items-start gap-4">
            <div className="text-4xl">🤖</div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-purple-100 mb-2">AI Orchestrator Report Active</h3>
              <p className="text-sm text-purple-200/80 mb-3">
                Generated by {aiReport.metadata.aiProvider} • {new Date(aiReport.metadata.generatedAt).toLocaleString()}
              </p>
              <div className="flex gap-4 text-sm">
                <div className="text-purple-200">
                  <span className="font-semibold">Garden Health:</span> {aiReport.executiveSummary?.gardenHealth}
                </div>
                <div className="text-purple-200">
                  <span className="font-semibold">Version:</span> {aiReport.metadata.analysisVersion}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab Content */}
      <div className="space-y-6">
        {selectedTab === 'overview' && (
          <div className="space-y-6">
            {/* AI Executive Summary or Regular */}
            <div className="bg-white/5 border border-cyan-400/20 rounded-2xl p-6">
              <h2 className="text-xl font-bold text-cyan-200 mb-4">📋 Executive Summary {aiReport && '(AI Enhanced)'}</h2>
              
              <div className="space-y-4">
                {aiReport?.executiveSummary ? (
                  <>
                    <div className="bg-purple-500/10 border border-purple-400/30 rounded-xl p-4 mb-4">
                      <h3 className="text-sm font-semibold text-purple-300 mb-3">🧠 AI Key Insights</h3>
                      <ul className="space-y-2">
                        {aiReport.executiveSummary.keyInsights?.map((insight, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-purple-100/90">
                            <span className="text-purple-400">•</span>
                            {insight}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h3 className="text-sm font-semibold text-cyan-300 mb-2">Top Priorities</h3>
                      <ul className="space-y-2">
                        {aiReport.executiveSummary.topPriorities?.map((priority, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-cyan-100/80">
                            <span className="text-red-400 font-bold">{idx + 1}.</span>
                            {priority}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-cyan-400/20">
                      <p className="text-xs text-cyan-300/70">
                        <span className="font-semibold">Action Required:</span> {aiReport.executiveSummary.actionRequired}
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <h3 className="text-sm font-semibold text-cyan-300 mb-2">Top Priorities</h3>
                      <ul className="space-y-2">
                        {executiveSummary.top3Priorities.map((priority, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-cyan-100/80">
                            <span className="text-red-400 font-bold">{idx + 1}.</span>
                            {priority}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {executiveSummary.positiveTrends.length > 0 && (
                      <div>
                        <h3 className="text-sm font-semibold text-emerald-300 mb-2">✅ Positive Trends</h3>
                        <ul className="space-y-1">
                          {executiveSummary.positiveTrends.map((trend, idx) => (
                            <li key={idx} className="text-sm text-emerald-200/80">• {trend}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {executiveSummary.concerningTrends.length > 0 && (
                      <div>
                        <h3 className="text-sm font-semibold text-amber-300 mb-2">⚠️ Concerning Trends</h3>
                        <ul className="space-y-1">
                          {executiveSummary.concerningTrends.map((trend, idx) => (
                            <li key={idx} className="text-sm text-amber-200/80">• {trend}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="pt-4 border-t border-cyan-400/20">
                      <p className="text-xs text-cyan-300/70">
                        <span className="font-semibold">Action Required By:</span> {executiveSummary.actionRequiredBy}
                      </p>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white/5 border border-orange-400/20 rounded-xl p-4">
                <div className="text-2xl font-bold text-orange-300">{workforceAnalysis.overworked}</div>
                <div className="text-sm text-orange-200/80 mt-1">Overworked</div>
                <div className="text-xs text-orange-300/60 mt-1">&gt;50h per week</div>
              </div>

              <div className="bg-white/5 border border-purple-400/20 rounded-xl p-4">
                <div className="text-2xl font-bold text-purple-300">{workforceAnalysis.meetingHeavy}</div>
                <div className="text-sm text-purple-200/80 mt-1">Meeting Overload</div>
                <div className="text-xs text-purple-300/60 mt-1">&gt;15h in meetings</div>
              </div>

              <div className="bg-white/5 border border-pink-400/20 rounded-xl p-4">
                <div className="text-2xl font-bold text-pink-300">{workforceAnalysis.highProjectLoad}</div>
                <div className="text-sm text-pink-200/80 mt-1">High Project Load</div>
                <div className="text-xs text-pink-300/60 mt-1">≥5 projects</div>
              </div>

              <div className="bg-white/5 border border-blue-400/20 rounded-xl p-4">
                <div className="text-2xl font-bold text-blue-300">{workforceAnalysis.underutilized}</div>
                <div className="text-sm text-blue-200/80 mt-1">Underutilized</div>
                <div className="text-xs text-blue-300/60 mt-1">&lt;35h per week</div>
              </div>
            </div>

            {/* Predictive Analytics Section */}
            {aiReport?.predictiveAnalytics && (
              <div className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-400/30 rounded-2xl p-6">
                <h2 className="text-xl font-bold text-indigo-200 mb-4">🔮 Predictive Analytics</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-sm font-semibold text-indigo-300 mb-3 flex items-center gap-2">
                      📈 Burnout Trajectory
                    </h3>
                    <div className={`text-3xl font-bold mb-2 ${
                      aiReport.predictiveAnalytics.burnoutTrajectory === 'Increasing' ? 'text-red-300' :
                      aiReport.predictiveAnalytics.burnoutTrajectory === 'Improving' ? 'text-emerald-300' : 'text-amber-300'
                    }`}>
                      {aiReport.predictiveAnalytics.burnoutTrajectory}
                    </div>
                    <p className="text-sm text-indigo-200/70">Overall workforce trend direction</p>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-indigo-300 mb-3 flex items-center gap-2">
                      ⚠️ At-Risk Employees
                    </h3>
                    <ul className="space-y-2">
                      {aiReport.predictiveAnalytics.atRiskEmployees?.slice(0, 5).map((emp, idx) => (
                        <li key={idx} className="text-sm text-red-200/80 bg-red-500/10 border border-red-400/20 rounded px-3 py-2">
                          {emp}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-emerald-300 mb-3 flex items-center gap-2">
                      ✅ Success Factors
                    </h3>
                    <ul className="space-y-1">
                      {aiReport.predictiveAnalytics.successFactors?.map((factor, idx) => (
                        <li key={idx} className="text-sm text-emerald-200/80">• {factor}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-red-300 mb-3 flex items-center gap-2">
                      🚩 Risk Factors
                    </h3>
                    <ul className="space-y-1">
                      {aiReport.predictiveAnalytics.riskFactors?.map((factor, idx) => (
                        <li key={idx} className="text-sm text-red-200/80">• {factor}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* Cultural Recommendations Section */}
            {aiReport?.culturalRecommendations && (
              <div className="bg-gradient-to-br from-teal-500/10 to-cyan-500/10 border border-teal-400/30 rounded-2xl p-6">
                <h2 className="text-xl font-bold text-teal-200 mb-4">🌱 Cultural Recommendations</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-sm font-semibold text-teal-300 mb-3 flex items-center gap-2">
                      ⚡ Quick Wins
                    </h3>
                    <ul className="space-y-2">
                      {aiReport.culturalRecommendations.quickWins?.map((win, idx) => (
                        <li key={idx} className="text-sm text-teal-200/80 bg-teal-500/10 border border-teal-400/20 rounded px-3 py-2">
                          {win}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-cyan-300 mb-3 flex items-center gap-2">
                      🎯 Long-Term Initiatives
                    </h3>
                    <ul className="space-y-2">
                      {aiReport.culturalRecommendations.longTermInitiatives?.map((init, idx) => (
                        <li key={idx} className="text-sm text-cyan-200/80 bg-cyan-500/10 border border-cyan-400/20 rounded px-3 py-2">
                          {init}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-indigo-300 mb-3 flex items-center gap-2">
                      👔 Leadership Actions
                    </h3>
                    <ul className="space-y-1">
                      {aiReport.culturalRecommendations.leadershipActions?.map((action, idx) => (
                        <li key={idx} className="text-sm text-indigo-200/80">• {action}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-blue-300 mb-3 flex items-center gap-2">
                      🤝 Team-Level Actions
                    </h3>
                    <ul className="space-y-1">
                      {aiReport.culturalRecommendations.teamLevelActions?.map((action, idx) => (
                        <li key={idx} className="text-sm text-blue-200/80">• {action}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {selectedTab === 'critical' && (
          <div className="space-y-4">
            <div className="bg-white/5 border border-red-400/30 rounded-2xl p-6">
              <h2 className="text-xl font-bold text-red-300 mb-4">
                🚨 Critical Burnout Cases {aiReport && '(AI Enhanced)'}
              </h2>
              <p className="text-sm text-red-200/70 mb-6">
                {aiReport?.criticalCases?.count || workforceAnalysis.critical} employees require immediate intervention
              </p>

              <div className="space-y-4">
                {aiReport?.criticalCases?.cases ? (
                  aiReport.criticalCases.cases.map((caseData, idx) => (
                    <div 
                      key={idx}
                      className="bg-gradient-to-br from-red-900/30 to-red-800/20 border-2 border-red-400/40 rounded-xl p-5 hover:border-red-400/60 transition"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="font-bold text-red-100 text-lg">{caseData.employeeId}</h3>
                          <p className="text-sm text-red-300/90">
                            {caseData.department} · {caseData.role}
                          </p>
                          <span className="inline-block mt-1 px-2 py-0.5 bg-red-500/30 border border-red-400/50 rounded text-xs text-red-200 font-semibold">
                            {caseData.status}
                          </span>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <div>
                          <h4 className="text-xs font-semibold text-red-300 mb-1">📊 Symptoms:</h4>
                          <p className="text-sm text-red-100/80">{caseData.symptoms}</p>
                        </div>

                        <div>
                          <h4 className="text-xs font-semibold text-red-300 mb-1">🔍 Root Cause:</h4>
                          <p className="text-sm text-red-100/80">{caseData.rootCause}</p>
                        </div>

                        <div className="bg-red-950/40 border border-red-500/30 rounded-lg p-3">
                          <h4 className="text-xs font-semibold text-red-200 mb-2">⚡ Immediate Action:</h4>
                          <p className="text-sm text-red-100">{caseData.immediateAction}</p>
                        </div>

                        <div>
                          <h4 className="text-xs font-semibold text-red-300 mb-1">🎯 Long-term:</h4>
                          <p className="text-sm text-red-200/70">{caseData.longTerm}</p>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  workforceAnalysis.criticalEmployees.map(emp => (
                  <div 
                    key={emp.Employee_ID || emp.id}
                    className="bg-red-900/20 border border-red-400/30 rounded-xl p-5 cursor-pointer hover:bg-red-900/30 transition"
                    onClick={() => navigate(`/employee/${emp.Employee_ID || emp.id}`)}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-semibold text-red-200">{emp.Employee_ID || emp.id}</h3>
                        <p className="text-sm text-red-300/70">
                          {emp.Department || emp.department} · {emp.Role || emp.role}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-red-300">
                          {(emp.Burnout_Score || emp.stress / 10).toFixed(1)}
                        </div>
                        <div className="text-xs text-red-400/70">burnout score</div>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-3 mb-3">
                      <div className="text-center">
                        <div className="text-lg font-bold text-red-200">
                          {(emp.Weekly_Hours || emp.hoursWorked || 0).toFixed(0)}h
                        </div>
                        <div className="text-xs text-red-300/60">weekly hours</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-red-200">
                          {emp.Project_Count || emp.tasksIndividual || 0}
                        </div>
                        <div className="text-xs text-red-300/60">projects</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-red-200">
                          {emp.Vacation_Days_Taken || emp.holidaysTaken || 0}
                        </div>
                        <div className="text-xs text-red-300/60">vacation days</div>
                      </div>
                    </div>

                    {emp.analysis.issues.length > 0 && (
                      <div className="mb-3">
                        <h4 className="text-xs font-semibold text-red-300 mb-2">Issues:</h4>
                        <ul className="space-y-1">
                          {emp.analysis.issues.map((issue, idx) => (
                            <li key={idx} className="text-xs text-red-200/80">• {issue}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {emp.analysis.recommendations.length > 0 && (
                      <div>
                        <h4 className="text-xs font-semibold text-red-300 mb-2">Recommendations:</h4>
                        <ul className="space-y-1">
                          {emp.analysis.recommendations.slice(0, 2).map((rec, idx) => (
                            <li key={idx} className="text-xs text-red-200/70">→ {rec}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ))
              )}
              </div>
            </div>
          </div>
        )}

        {selectedTab === 'workload' && (
          <div className="space-y-4">
            <div className="bg-white/5 border border-cyan-400/20 rounded-2xl p-6">
              <h2 className="text-xl font-bold text-cyan-200 mb-4">⚖️ Workload Redistribution Opportunities</h2>
              <p className="text-sm text-cyan-200/70 mb-6">
                Balance workload between overworked and underutilized team members
              </p>

              <div className="space-y-4">
                {redistributionOpportunities.map((opp, idx) => (
                  <div 
                    key={idx}
                    className="bg-gradient-to-r from-orange-900/20 to-blue-900/20 border border-cyan-400/20 rounded-xl p-5"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        opp.priority === 'high' 
                          ? 'bg-red-500/30 text-red-200 border border-red-400/40'
                          : 'bg-amber-500/30 text-amber-200 border border-amber-400/40'
                      }`}>
                        {opp.priority.toUpperCase()} PRIORITY
                      </span>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4 mb-4">
                      <div className="bg-orange-900/30 border border-orange-400/30 rounded-lg p-4">
                        <div className="text-xs text-orange-300 mb-2">FROM (Overworked)</div>
                        <div className="font-semibold text-orange-200">{opp.from.id}</div>
                        <div className="text-sm text-orange-300/70">{opp.from.department}</div>
                        <div className="grid grid-cols-2 gap-2 mt-3">
                          <div>
                            <div className="text-lg font-bold text-orange-200">{opp.from.weeklyHours.toFixed(0)}h</div>
                            <div className="text-xs text-orange-300/60">weekly</div>
                          </div>
                          <div>
                            <div className="text-lg font-bold text-orange-200">{opp.from.projectCount}</div>
                            <div className="text-xs text-orange-300/60">projects</div>
                          </div>
                        </div>
                      </div>

                      <div className="bg-blue-900/30 border border-blue-400/30 rounded-lg p-4">
                        <div className="text-xs text-blue-300 mb-2">TO (Available Capacity)</div>
                        <div className="font-semibold text-blue-200">{opp.to.id}</div>
                        <div className="text-sm text-blue-300/70">{opp.to.department}</div>
                        <div className="grid grid-cols-2 gap-2 mt-3">
                          <div>
                            <div className="text-lg font-bold text-blue-200">{opp.to.weeklyHours.toFixed(0)}h</div>
                            <div className="text-xs text-blue-300/60">weekly</div>
                          </div>
                          <div>
                            <div className="text-lg font-bold text-blue-200">{opp.to.projectCount}</div>
                            <div className="text-xs text-blue-300/60">projects</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div>
                        <span className="text-xs font-semibold text-cyan-300">Recommendation: </span>
                        <span className="text-sm text-cyan-200/80">{opp.recommendation}</span>
                      </div>
                      <div>
                        <span className="text-xs font-semibold text-emerald-300">Expected Impact: </span>
                        <span className="text-sm text-emerald-200/80">{opp.expectedImpact}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {selectedTab === 'vacation' && (
          <div className="space-y-4">
            <div className="bg-white/5 border border-cyan-400/20 rounded-2xl p-6">
              <h2 className="text-xl font-bold text-cyan-200 mb-4">🏖️ Vacation Recommendations</h2>
              <p className="text-sm text-cyan-200/70 mb-6">
                Employees who need time off for recovery and wellness
              </p>

              <div className="space-y-4">
                {vacationRecommendations.map((rec, idx) => (
                  <div 
                    key={idx}
                    className={`rounded-xl p-5 border cursor-pointer hover:scale-[1.02] transition ${
                      rec.urgency === 'immediate' 
                        ? 'bg-red-900/20 border-red-400/40'
                        : rec.urgency === 'high'
                        ? 'bg-orange-900/20 border-orange-400/30'
                        : 'bg-amber-900/20 border-amber-400/30'
                    }`}
                    onClick={() => navigate(`/employee/${rec.employeeId}`)}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className={`font-semibold ${
                          rec.urgency === 'immediate' ? 'text-red-200' :
                          rec.urgency === 'high' ? 'text-orange-200' : 'text-amber-200'
                        }`}>
                          {rec.employeeId}
                        </h3>
                        <p className={`text-sm ${
                          rec.urgency === 'immediate' ? 'text-red-300/70' :
                          rec.urgency === 'high' ? 'text-orange-300/70' : 'text-amber-300/70'
                        }`}>
                          {rec.department}
                        </p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                        rec.urgency === 'immediate' 
                          ? 'bg-red-500/40 text-red-200 border border-red-400/50'
                          : rec.urgency === 'high'
                          ? 'bg-orange-500/40 text-orange-200 border border-orange-400/50'
                          : 'bg-amber-500/40 text-amber-200 border border-amber-400/50'
                      }`}>
                        {rec.urgency}
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-3 mb-3">
                      <div>
                        <div className={`text-lg font-bold ${
                          rec.urgency === 'immediate' ? 'text-red-200' :
                          rec.urgency === 'high' ? 'text-orange-200' : 'text-amber-200'
                        }`}>
                          {rec.recommendedDuration}
                        </div>
                        <div className="text-xs opacity-70">recommended</div>
                      </div>
                      <div>
                        <div className={`text-lg font-bold ${
                          rec.urgency === 'immediate' ? 'text-red-200' :
                          rec.urgency === 'high' ? 'text-orange-200' : 'text-amber-200'
                        }`}>
                          {rec.currentBurnout.toFixed(1)}
                        </div>
                        <div className="text-xs opacity-70">burnout</div>
                      </div>
                      <div>
                        <div className={`text-lg font-bold ${
                          rec.urgency === 'immediate' ? 'text-red-200' :
                          rec.urgency === 'high' ? 'text-orange-200' : 'text-amber-200'
                        }`}>
                          {rec.vacationTaken}
                        </div>
                        <div className="text-xs opacity-70">days taken</div>
                      </div>
                    </div>

                    <p className={`text-sm ${
                      rec.urgency === 'immediate' ? 'text-red-200/80' :
                      rec.urgency === 'high' ? 'text-orange-200/80' : 'text-amber-200/80'
                    }`}>
                      {rec.rationale}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {selectedTab === 'meetings' && (
          <div className="space-y-4">
            <div className="bg-white/5 border border-cyan-400/20 rounded-2xl p-6">
              <h2 className="text-xl font-bold text-cyan-200 mb-4">
                📅 Meeting Optimization {aiReport && '(AI Enhanced)'}
              </h2>
              <p className="text-sm text-cyan-200/70 mb-6">
                Strategies to reduce meeting overload and improve productivity
              </p>

              <div className="space-y-4">
                {aiReport?.meetingOptimization?.strategies ? (
                  aiReport.meetingOptimization.strategies.map((opt, idx) => (
                    <div 
                      key={idx}
                      className="bg-gradient-to-br from-blue-500/10 to-indigo-500/10 border-2 border-blue-400/30 rounded-xl p-5"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="font-bold text-blue-100 text-lg">{opt.employeeId}</h3>
                          <p className="text-sm text-blue-300/80">{opt.role}</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div>
                          <div className="text-xs text-blue-300/70 mb-1">Current Meetings</div>
                          <div className="text-2xl font-bold text-red-300">{opt.currentMeetings}</div>
                        </div>
                        <div>
                          <div className="text-xs text-blue-300/70 mb-1">Target Meetings</div>
                          <div className="text-2xl font-bold text-emerald-300">{opt.targetMeetings}</div>
                        </div>
                      </div>

                      <div className="bg-blue-950/40 border border-blue-500/30 rounded-lg p-3">
                        <h4 className="text-xs font-semibold text-blue-200 mb-2">📋 Strategy:</h4>
                        <p className="text-sm text-blue-100">{opt.strategy}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-cyan-300/60">
                    <p>Click "Generate AI Report" to get meeting optimization strategies</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {selectedTab === 'warnings' && (
          <div className="space-y-4">
            <div className="bg-white/5 border border-amber-400/20 rounded-2xl p-6">
              <h2 className="text-xl font-bold text-amber-200 mb-4">
                ⚠️ Early Warning Signals {aiReport && '(AI Enhanced)'}
              </h2>
              <p className="text-sm text-amber-200/70 mb-6">
                Proactive detection of burnout patterns and trending issues
              </p>

              <div className="space-y-4">
                {aiReport?.earlyWarningSignals ? (
                  aiReport.earlyWarningSignals.map((signal, idx) => (
                    <div 
                      key={idx}
                      className={`rounded-xl p-5 border-2 ${
                        signal.riskLevel === 'high' 
                          ? 'bg-red-500/10 border-red-400/40'
                          : signal.riskLevel === 'medium'
                          ? 'bg-orange-500/10 border-orange-400/40'
                          : 'bg-yellow-500/10 border-yellow-400/40'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <h3 className={`font-bold text-lg ${
                          signal.riskLevel === 'high' ? 'text-red-200' :
                          signal.riskLevel === 'medium' ? 'text-orange-200' : 'text-yellow-200'
                        }`}>
                          {signal.pattern}
                        </h3>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          signal.riskLevel === 'high' 
                            ? 'bg-red-500/30 text-red-200'
                            : signal.riskLevel === 'medium'
                            ? 'bg-orange-500/30 text-orange-200'
                            : 'bg-yellow-500/30 text-yellow-200'
                        }`}>
                          {signal.riskLevel.toUpperCase()} RISK
                        </span>
                      </div>

                      <div className="mb-3">
                        <h4 className="text-xs font-semibold text-white/70 mb-2">Affected Employees:</h4>
                        <div className="flex flex-wrap gap-2">
                          {signal.affectedEmployees?.map((empId, i) => (
                            <span key={i} className="px-2 py-1 bg-white/10 border border-white/20 rounded text-xs">
                              {empId}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className={`rounded-lg p-3 ${
                        signal.riskLevel === 'high' 
                          ? 'bg-red-950/40 border border-red-500/30'
                          : signal.riskLevel === 'medium'
                          ? 'bg-orange-950/40 border border-orange-500/30'
                          : 'bg-yellow-950/40 border border-yellow-500/30'
                      }`}>
                        <h4 className="text-xs font-semibold text-white/80 mb-2">🎯 Preventive Action:</h4>
                        <p className="text-sm text-white/90">{signal.preventiveAction}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-amber-300/60">
                    <p>Click "Generate AI Report" to detect early warning signals</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {selectedTab === 'departments' && (
          <div className="space-y-4">
            <div className="bg-white/5 border border-cyan-400/20 rounded-2xl p-6">
              <h2 className="text-xl font-bold text-cyan-200 mb-4">
                🏢 Department Health Analysis {aiReport && '(AI Enhanced)'}
              </h2>
              
              <div className="space-y-4">
                {aiReport?.departmentInsights && (
                  <div className="mb-6 bg-purple-500/10 border-2 border-purple-400/30 rounded-xl p-5">
                    <h3 className="text-lg font-bold text-purple-200 mb-4">🧠 AI Department Insights</h3>
                    <div className="space-y-4">
                      {aiReport.departmentInsights.map((insight, idx) => (
                        <div key={idx} className="bg-purple-900/20 border border-purple-400/30 rounded-lg p-4">
                          <div className="flex items-start justify-between mb-3">
                            <h4 className="font-bold text-purple-100">{insight.department}</h4>
                            <span className={`px-2 py-1 rounded text-xs font-semibold ${
                              insight.healthStatus === 'critical' ? 'bg-red-500/30 text-red-200' :
                              insight.healthStatus === 'warning' ? 'bg-amber-500/30 text-amber-200' :
                              'bg-emerald-500/30 text-emerald-200'
                            }`}>
                              {insight.healthStatus}
                            </span>
                          </div>
                          
                          {insight.keyIssues && insight.keyIssues.length > 0 && (
                            <div className="mb-3">
                              <h5 className="text-xs font-semibold text-purple-300 mb-2">🔍 Key Issues:</h5>
                              <ul className="space-y-1">
                                {insight.keyIssues.map((issue, i) => (
                                  <li key={i} className="text-sm text-purple-100/80">• {issue}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                          
                          {insight.recommendations && insight.recommendations.length > 0 && (
                            <div className="mb-3">
                              <h5 className="text-xs font-semibold text-purple-300 mb-2">💡 Recommendations:</h5>
                              <ul className="space-y-1">
                                {insight.recommendations.map((rec, i) => (
                                  <li key={i} className="text-sm text-purple-100/80">→ {rec}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                          
                          {insight.teamMoraleIndicator && (
                            <div className="text-sm text-purple-200/70 italic">
                              💬 Team Morale: {insight.teamMoraleIndicator}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {workforceAnalysis.departmentStats.map(dept => (
                  <div 
                    key={dept.department}
                    className={`rounded-xl p-5 border ${
                      dept.healthStatus === 'critical' 
                        ? 'bg-red-900/20 border-red-400/30'
                        : dept.healthStatus === 'warning'
                        ? 'bg-amber-900/20 border-amber-400/30'
                        : 'bg-emerald-900/20 border-emerald-400/30'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className={`text-lg font-bold ${
                          dept.healthStatus === 'critical' ? 'text-red-200' :
                          dept.healthStatus === 'warning' ? 'text-amber-200' : 'text-emerald-200'
                        }`}>
                          {dept.department}
                        </h3>
                        <p className="text-sm opacity-70">{dept.count} employees</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold uppercase ${
                        dept.healthStatus === 'critical' 
                          ? 'bg-red-500/40 text-red-200 border border-red-400/50'
                          : dept.healthStatus === 'warning'
                          ? 'bg-amber-500/40 text-amber-200 border border-amber-400/50'
                          : 'bg-emerald-500/40 text-emerald-200 border border-emerald-400/50'
                      }`}>
                        {dept.healthStatus}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                      <div>
                        <div className={`text-2xl font-bold ${
                          dept.healthStatus === 'critical' ? 'text-red-200' :
                          dept.healthStatus === 'warning' ? 'text-amber-200' : 'text-emerald-200'
                        }`}>
                          {dept.avgBurnout.toFixed(1)}
                        </div>
                        <div className="text-xs opacity-70">avg burnout</div>
                      </div>
                      <div>
                        <div className={`text-2xl font-bold ${
                          dept.healthStatus === 'critical' ? 'text-red-200' :
                          dept.healthStatus === 'warning' ? 'text-amber-200' : 'text-emerald-200'
                        }`}>
                          {dept.avgHours.toFixed(0)}h
                        </div>
                        <div className="text-xs opacity-70">avg hours</div>
                      </div>
                      <div>
                        <div className={`text-2xl font-bold ${
                          dept.healthStatus === 'critical' ? 'text-red-200' :
                          dept.healthStatus === 'warning' ? 'text-amber-200' : 'text-emerald-200'
                        }`}>
                          {dept.avgProjects.toFixed(1)}
                        </div>
                        <div className="text-xs opacity-70">avg projects</div>
                      </div>
                      <div>
                        <div className={`text-2xl font-bold ${
                          dept.healthStatus === 'critical' ? 'text-red-200' :
                          dept.healthStatus === 'warning' ? 'text-amber-200' : 'text-emerald-200'
                        }`}>
                          {dept.critical}
                        </div>
                        <div className="text-xs opacity-70">critical cases</div>
                      </div>
                    </div>

                    <div className="flex gap-4 text-xs">
                      <span className="text-emerald-300">✓ {dept.healthy} Healthy</span>
                      <span className="text-amber-300">⚠ {dept.warning} Warning</span>
                      <span className="text-red-300">✗ {dept.critical} Critical</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
