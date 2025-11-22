import React, { useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { DEMO_EMPLOYEES } from './EmployeeMoodGrid';
import { computeEmotion } from '../utils/emotionEngine';

// Import all emotion variants for alex and alice
import alexAngry from '../assets/alexangry.png';
import alexSad from '../assets/alexsad.png';
import alexAnxious from '../assets/alicetired.png';
import alexNormal from '../assets/alexnormal.png';
import alexHappy from '../assets/alexhappy.png';
import alexThriving from '../assets/alexthriving.png';

import aliceAngry from '../assets/aliceangry.png';
import aliceSad from '../assets/aliceanxious.png';
import aliceAnxious from '../assets/alicetired.png';
import aliceNormal from '../assets/alicenormal.png';
import aliceHappy from '../assets/alicehappy.png';
import aliceThriving from '../assets/alicethriving.png';

// Emotion-to-image map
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

function selectAvatar(emp) {
  const genderKey = emp.gender === 'f' ? 'female' : 'male';
  const emotionSet = AVATARS[genderKey];
  return emotionSet[emp.emotion] || emotionSet.normal;
}

// NEW: Calculate burnout risk score
function calculateBurnoutScore(emp) {
  // Simple heuristic: stress + (hours/80)*100 - (holidays*20)
  return emp.stress + (emp.hoursWorked / 80) * 100 - (emp.holidaysTaken * 20);
}

export default function DepartmentAvatars() {
  const { deptId } = useParams();
  const navigate = useNavigate();

  const list = useMemo(() =>
    DEMO_EMPLOYEES
      .filter(e => (e.department || 'unknown') === deptId)
      .map(e => ({ 
        ...e, 
        emotion: computeEmotion(e),
        burnoutScore: calculateBurnoutScore(e)
      }))
      .sort((a, b) => b.burnoutScore - a.burnoutScore) // SORT by burnout score descending
  , [deptId]);

  if (!list.length) {
    return <div className="text-cyan-300">No employees found for "{deptId}".</div>;
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-cyan-200 mb-6 capitalize">{deptId} Department</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {list.map((emp, index) => {
          const critical = ['angry','sad','anxious'].includes(emp.emotion);
          return (
            <div
              key={emp.id}
              className={`bg-white/5 border rounded-2xl p-5 flex items-center gap-5 ${
                critical ? 'border-red-500/40 shadow-[0_0_10px_rgba(239,68,68,0.4)]' : 'border-cyan-400/30'
              }`}
            >
              <div className="relative w-24 h-24 rounded-xl overflow-hidden border-4 border-cyan-500/40 flex-shrink-0">
                <img 
                  src={selectAvatar(emp)} 
                  alt={emp.id} 
                  className="w-full h-full object-cover" 
                />
                {/* Burnout rank badge */}
                {index < 3 && (
                  <div className="absolute top-1 right-1 w-6 h-6 rounded-full bg-red-600 text-white text-xs font-bold flex items-center justify-center border-2 border-red-400">
                    {index + 1}
                  </div>
                )}
              </div>
              <div className="flex-1">
                <div className="font-semibold text-cyan-100 text-lg">{emp.id}</div>
                <div className="text-sm text-cyan-300/80">{emp.name} · {emp.role}</div>
                <div className={`text-sm capitalize ${critical ? 'text-red-400' : 'text-emerald-300'}`}>{emp.emotion}</div>
                <div className="mt-2 text-xs text-cyan-300/70">
                  Hours: {emp.hoursWorked} · Stress: {emp.stress}% · Burnout: {emp.burnoutScore.toFixed(0)}
                </div>
                <button
                  onClick={() => navigate(`/employee/${emp.id}`)}
                  className="mt-3 px-4 py-2 rounded-full bg-gradient-to-r from-cyan-600 to-blue-600 text-white text-xs font-semibold hover:from-cyan-500 hover:to-blue-500"
                >
                  View Detail →
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
