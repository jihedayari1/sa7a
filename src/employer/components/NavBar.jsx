import React from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function EmployerNavBar() {
  const navigate = useNavigate();
  const logout = () => {
    try {
      localStorage.removeItem('employer_auth');
      localStorage.removeItem('employerToken');
      const role = localStorage.getItem('role');
      if (role === 'employer') localStorage.removeItem('role');
    } catch {}
    navigate('/login', { replace: true });
  };

  return (
    <nav className="w-full bg-transparent px-4 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/employer/land" className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-cyan-500 font-extrabold text-xl">
          Recrutopia Hire
        </Link>
        <div className="flex items-center gap-4">
          <Link to="/employer/jobs" className="text-cyan-100 hover:text-cyan-300">Jobs</Link>
          <Link to="/employer/candidates" className="text-cyan-100 hover:text-cyan-300">Candidates</Link>
          <Link to="/employer/settings" className="text-cyan-100 hover:text-cyan-300">Settings</Link>
          <button onClick={logout} className="px-4 py-2 rounded-full bg-gradient-to-r from-cyan-600 to-blue-600 text-white text-sm hover:from-cyan-500 hover:to-blue-500">
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
