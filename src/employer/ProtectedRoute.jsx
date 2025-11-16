import React from 'react';
import { Navigate } from 'react-router-dom';

const MODE = import.meta.env.MODE;
const DEV_EMPLOYER = MODE === 'employer';

function isEmployerAuthed() {
  if (typeof window === 'undefined') return false;
  if (DEV_EMPLOYER) return true; // bypass during employer dev
  const role = localStorage.getItem('role') || localStorage.getItem('auth_role') || localStorage.getItem('userType');
  return (
    localStorage.getItem('employer_auth') === '1' ||
    role === 'employer' ||
    !!localStorage.getItem('employerToken')
  );
}

export default function ProtectedRouteEmployer({ children }) {
  return isEmployerAuthed() ? children : <Navigate to="/login" replace />;
}
