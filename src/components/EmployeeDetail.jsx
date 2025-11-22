import React, { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { DEMO_EMPLOYEES } from './EmployeeMoodGrid';
import { computeEmotion, explainEmotion } from '../utils/emotionEngine';
import { analyzeEmployee, analyzeWorkforce, findRedistributionOpportunities } from '../utils/burnoutAnalysis';

import alexAngry from '../assets/alexangry.png';
import alexSad from '../assets/alexsad.png';
import alexAnxious from '../assets/alextired.png';
import alexNormal from '../assets/alexnormal.png';
import alexHappy from '../assets/alexhappy.png';
import alexThriving from '../assets/alexthriving.png';

import aliceAngry from '../assets/aliceangry.png';
import aliceSad from '../assets/aliceanxious.png';
import aliceAnxious from '../assets/alicetired.png';
import aliceNormal from '../assets/alicenormal.png';
import aliceHappy from '../assets/alicehappy.png';
import aliceThriving from '../assets/alicethriving.png';

const AVATARS = {
  male: {
    angry: alexAngry,
    sad: alexSad,
    anxious: alexAnxious,
    normal: alexNormal,
    happy: alexHappy,
    thriving: alexThriving,
  },
  female: {
    angry: aliceAngry,
    sad: aliceSad,
    anxious: aliceAnxious,
    normal: aliceNormal,
    happy: aliceHappy,
    thriving: aliceThriving,
  }
};

export default function EmployeeDetail() {
  const { id } = useParams();
  const employee = useMemo(() => DEMO_EMPLOYEES.find(e => e.id === id), [id]);

  if (!employee) return <div className="text-cyan-300">Employee not found.</div>;

  const emotion = computeEmotion(employee);
  const info = explainEmotion(employee, emotion);
  const burnoutAnalysis = analyzeEmployee(employee);
  
  const workforceAnalysis = useMemo(() => analyzeWorkforce(DEMO_EMPLOYEES), []);
  const redistributionOpportunities = useMemo(() => 
    findRedistributionOpportunities(workforceAnalysis), [workforceAnalysis]
  );
  
  const relevantOpportunity = redistributionOpportunities.find(
    opp => opp.from.id === id || opp.to.id === id
  );
  
  const genderKey = employee.gender === 'f' ? 'female' : 'male';
  const emotionSet = AVATARS[genderKey];
  const avatarSrc = emotionSet[emotion] || emotionSet.normal;

  return (
    <div className="grid lg:grid-cols-[420px_1fr] gap-10">
      {/* Left: Large avatar & basics */}
      <div className="flex flex-col gap-6">
        <div className="w-full aspect-square max-w-[420px] rounded-3xl overflow-hidden border-8 border-cyan-500/40 shadow-xl">
          <img src={avatarSrc} alt={employee.id} className="w-full h-full object-cover" />
        </div>
        <div className="bg-white/5 rounded-2xl p-6 border border-cyan-400/30">
          <h2 className="text-2xl font-bold text-cyan-100">{employee.id}</h2>
          <div className="text-cyan-200">{employee.name}</div>
          <div className={`text-lg capitalize mt-1 ${
            ['angry','sad','anxious'].includes(emotion) ? 'text-red-400' : emotion === 'thriving' ? 'text-emerald-300' : 'text-cyan-300'
          }`}>
            {emotion}
          </div>
          
          {/* Burnout Status Badge */}
          <div className="mt-3">
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold ${
              burnoutAnalysis.status === 'healthy' 
                ? 'bg-emerald-500/30 text-emerald-200 border border-emerald-400/40'
                : burnoutAnalysis.status === 'warning'
                ? 'bg-amber-500/30 text-amber-200 border border-amber-400/40'
                : 'bg-red-500/30 text-red-200 border border-red-400/40'
            }`}>
              {burnoutAnalysis.status === 'healthy' && '✓ Healthy'}
              {burnoutAnalysis.status === 'warning' && '⚠ Warning'}
              {burnoutAnalysis.status === 'critical' && '🚨 Critical'}
              <span className="ml-2 text-xl font-bold">{burnoutAnalysis.metrics.burnout.toFixed(1)}</span>
            </div>
            <div className="mt-2 text-yellow-300 font-bold">
              {burnoutAnalysis.rewardPoints} wellness points
            </div>
          </div>

          <div className="mt-4 text-sm text-cyan-200/80">
            <div>Email: <span className="text-cyan-100">{employee.email}</span></div>
            <div>Department: <span className="capitalize">{employee.department}</span></div>
            <div>Role: <span>{employee.role}</span></div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2 text-xs">
            <Tag label={`Hours ${employee.hoursWorked}`} />
            <Tag label={`Stress ${employee.stress}%`} />
            <Tag label={`Ind ${employee.tasksIndividual}`} />
            <Tag label={`Team ${employee.tasksTeam}`} />
            <Tag label={`Remote ${employee.remoteHours}`} />
            <Tag label={`Holidays ${employee.holidaysTaken}`} />
          </div>
          <div className="mt-6 flex gap-3">
            <Link
              to={`/departments/${employee.department}`}
              className="px-4 py-2 rounded-full bg-gradient-to-r from-cyan-600 to-blue-600 text-white text-xs font-semibold hover:from-cyan-500 hover:to-blue-500"
            >
              Back to Department
            </Link>
            <Link
              to="/departments"
              className="px-4 py-2 rounded-full bg-white/10 border border-cyan-400/30 text-cyan-200 text-xs font-semibold hover:bg-white/15"
            >
              All Departments
            </Link>
          </div>
        </div>
      </div>

      {/* Right: Analysis */}
      <div className="flex flex-col gap-6">
        {/* Burnout Issues & Recommendations */}
        {(burnoutAnalysis.issues.length > 0 || burnoutAnalysis.recommendations.length > 0) && (
          <div className={`rounded-2xl p-6 border-2 shadow-xl ${
            burnoutAnalysis.status === 'critical' 
              ? 'bg-gradient-to-br from-red-900/30 via-red-800/25 to-red-900/30 border-red-400/60'
              : burnoutAnalysis.status === 'warning'
              ? 'bg-gradient-to-br from-amber-900/30 via-amber-800/25 to-amber-900/30 border-amber-400/60'
              : 'bg-gradient-to-br from-emerald-900/30 via-emerald-800/25 to-emerald-900/30 border-emerald-400/60'
          }`}>
            <h3 className={`text-xl font-bold mb-5 flex items-center gap-2 ${
              burnoutAnalysis.status === 'critical' ? 'text-red-100' :
              burnoutAnalysis.status === 'warning' ? 'text-amber-100' : 'text-emerald-100'
            }`}>
              <span className="text-2xl">📊</span>
              Burnout Assessment
            </h3>
            
            {burnoutAnalysis.issues.length > 0 && (
              <div className={`mb-5 rounded-xl p-4 ${
                burnoutAnalysis.status === 'critical' 
                  ? 'bg-red-950/40 border border-red-400/30'
                  : burnoutAnalysis.status === 'warning'
                  ? 'bg-amber-950/40 border border-amber-400/30'
                  : 'bg-emerald-950/40 border border-emerald-400/30'
              }`}>
                <h4 className={`text-base font-bold mb-3 flex items-center gap-2 ${
                  burnoutAnalysis.status === 'critical' ? 'text-red-200' :
                  burnoutAnalysis.status === 'warning' ? 'text-amber-200' : 'text-emerald-200'
                }`}>
                  ⚠️ Issues Detected:
                </h4>
                <ul className="space-y-2.5">
                  {burnoutAnalysis.issues.map((issue, i) => (
                    <li key={i} className={`text-sm font-medium flex items-start gap-2 ${
                      burnoutAnalysis.status === 'critical' ? 'text-red-100' :
                      burnoutAnalysis.status === 'warning' ? 'text-amber-100' : 'text-emerald-100'
                    }`}>
                      <span className={`inline-block mt-1 ${
                        burnoutAnalysis.status === 'critical' ? 'text-red-400' :
                        burnoutAnalysis.status === 'warning' ? 'text-amber-400' : 'text-emerald-400'
                      }`}>🔴</span>
                      {issue}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            
            {burnoutAnalysis.recommendations.length > 0 && (
              <div className={`rounded-xl p-4 ${
                burnoutAnalysis.status === 'critical' 
                  ? 'bg-red-950/40 border border-red-400/30'
                  : burnoutAnalysis.status === 'warning'
                  ? 'bg-amber-950/40 border border-amber-400/30'
                  : 'bg-emerald-950/40 border border-emerald-400/30'
              }`}>
                <h4 className={`text-base font-bold mb-3 flex items-center gap-2 ${
                  burnoutAnalysis.status === 'critical' ? 'text-red-200' :
                  burnoutAnalysis.status === 'warning' ? 'text-amber-200' : 'text-emerald-200'
                }`}>
                  💡 Recommendations:
                </h4>
                <ul className="space-y-2.5">
                  {burnoutAnalysis.recommendations.map((rec, i) => (
                    <li key={i} className={`text-sm font-medium flex items-start gap-2 ${
                      burnoutAnalysis.status === 'critical' ? 'text-red-100' :
                      burnoutAnalysis.status === 'warning' ? 'text-amber-100' : 'text-emerald-100'
                    }`}>
                      <span className={`inline-block mt-0.5 ${
                        burnoutAnalysis.status === 'critical' ? 'text-red-400' :
                        burnoutAnalysis.status === 'warning' ? 'text-amber-400' : 'text-emerald-400'
                      }`}>🟢</span>
                      {rec}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* Workload Redistribution Opportunity */}
        {relevantOpportunity && (
          <div className="bg-gradient-to-r from-orange-900/20 to-blue-900/20 border border-cyan-400/30 rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-cyan-200 mb-4">
              ⚖️ Workload Redistribution Opportunity
            </h3>
            <div className={`mb-3 inline-flex px-3 py-1 rounded-full text-xs font-semibold ${
              relevantOpportunity.priority === 'high' 
                ? 'bg-red-500/30 text-red-200 border border-red-400/40'
                : 'bg-amber-500/30 text-amber-200 border border-amber-400/40'
            }`}>
              {relevantOpportunity.priority.toUpperCase()} PRIORITY
            </div>
            
            <div className="space-y-3 mt-4 text-sm">
              <div>
                <span className="font-semibold text-cyan-300">From: </span>
                <span className="text-orange-200">{relevantOpportunity.from.id}</span>
                <span className="text-cyan-200/70"> ({relevantOpportunity.from.weeklyHours.toFixed(0)}h/week, {relevantOpportunity.from.projectCount} projects)</span>
              </div>
              <div>
                <span className="font-semibold text-cyan-300">To: </span>
                <span className="text-blue-200">{relevantOpportunity.to.id}</span>
                <span className="text-cyan-200/70"> ({relevantOpportunity.to.weeklyHours.toFixed(0)}h/week, {relevantOpportunity.to.projectCount} projects)</span>
              </div>
              <div className="pt-3 border-t border-cyan-400/20">
                <div className="text-cyan-300 font-semibold">Recommendation:</div>
                <div className="text-cyan-200/80 mt-1">{relevantOpportunity.recommendation}</div>
              </div>
              <div>
                <div className="text-emerald-300 font-semibold">Expected Impact:</div>
                <div className="text-emerald-200/80 mt-1">{relevantOpportunity.expectedImpact}</div>
              </div>
            </div>
          </div>
        )}

        <div className="bg-white/5 rounded-2xl p-6 border border-cyan-400/30">
          <h3 className="text-xl font-semibold text-cyan-200 mb-3">Emotional State Analysis</h3>
          <p className="text-sm text-cyan-100/80 leading-relaxed">{info.summary}</p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white/5 rounded-2xl p-6 border border-cyan-400/20">
            <h4 className="text-cyan-300 font-semibold mb-3 text-sm">Contributing Factors</h4>
            <ul className="space-y-3 text-xs">
              {info.factors.map((f,i)=>(
                <li key={i} className="bg-white/5 rounded-lg p-3 border border-cyan-400/10">
                  <div className="text-cyan-200">
                    <span className="text-cyan-300">{f.label}:</span> {f.value}
                  </div>
                  <div className="mt-1 text-cyan-300/60">{f.note}</div>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white/5 rounded-2xl p-6 border border-cyan-400/20">
            <h4 className="text-cyan-300 font-semibold mb-3 text-sm">Suggested Interventions</h4>
            <div className="space-y-3 text-xs">
              {info.interventions.map((it,i)=>(
                <div key={i} className="bg-gradient-to-r from-cyan-600/10 to-blue-600/10 border border-cyan-400/10 rounded-md px-3 py-2">
                  {it}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Tag({ label }) {
  return (
    <span className="px-2 py-1 rounded-full bg-cyan-600/20 border border-cyan-400/30 text-cyan-200">
      {label}
    </span>
  );
}
