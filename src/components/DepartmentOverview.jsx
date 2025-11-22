import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { DEMO_EMPLOYEES } from './EmployeeMoodGrid';
import { computeEmotion } from '../utils/emotionEngine';

const CRITICAL_SET = new Set(['angry','sad','anxious']);

export default function DepartmentOverview() {
  const navigate = useNavigate();

  const departments = useMemo(() => {
    const bucket = {};
    DEMO_EMPLOYEES.forEach(e => {
      const emotion = computeEmotion(e);
      const key = e.department || 'unknown';
      if (!bucket[key]) bucket[key] = { name: key, employees: [], critical: 0 };
      bucket[key].employees.push({ ...e, emotion });
      if (CRITICAL_SET.has(emotion)) bucket[key].critical += 1;
    });
    return Object.values(bucket)
      .sort((a,b) => b.critical - a.critical || a.name.localeCompare(b.name));
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold text-cyan-200 mb-6">Departments Health</h1>
      <div className="grid md:grid-cols-2 gap-6">
        {departments.map(d => {
          const severityClass =
            d.critical > 0
              ? 'border-red-500/50 shadow-[0_0_12px_rgba(239,68,68,0.4)]'
              : 'border-cyan-400/30';
          return (
            <button
              key={d.name}
              onClick={() => navigate(`/departments/${d.name}`)}
              className={`group text-left bg-white/5 rounded-2xl p-5 border ${severityClass} hover:bg-white/10 transition`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-lg font-semibold capitalize text-cyan-100">{d.name}</span>
                <span
                  className={`text-xs px-3 py-1 rounded-full ${
                    d.critical > 0
                      ? 'bg-red-600/30 text-red-300 border border-red-400/40'
                      : 'bg-cyan-600/30 text-cyan-200 border border-cyan-400/40'
                  }`}
                >
                  {d.critical > 0 ? `${d.critical} critical` : 'Stable'}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {d.employees.slice(0,6).map(emp => (
                  <span
                    key={emp.id}
                    className={`text-2xs px-2 py-1 rounded-full border ${
                      CRITICAL_SET.has(emp.emotion)
                        ? 'bg-red-500/20 text-red-300 border-red-400/30'
                        : 'bg-cyan-500/20 text-cyan-300 border-cyan-400/30'
                    }`}
                  >
                    {emp.name}:{emp.emotion}
                  </span>
                ))}
              </div>
              <div className="mt-3 text-xs text-cyan-300/70">
                Total: {d.employees.length} · Critical: {d.critical}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
