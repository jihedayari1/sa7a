import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// --- Guest pages ---
import AboutUs from "./guest/pages/AboutUs";
import HowItWorks from "./guest/pages/HowItWorks";
import LandingPageGuest from "./guest/pages/LandingPage";
import Login from "./guest/pages/Login";
import Register from "./guest/pages/Register";
import PricingGuest from "./guest/pages/PricingGuest";

// --- Job seeker pages ---
import ProtectedRouteSeeker from "./Jobseeker/ProtectedRoute";
import LandingPageSeeker from "./Jobseeker/pages/LandingPage";
import JobFinder from "./Jobseeker/pages/JobFinder";
import MockInterview from "./Jobseeker/pages/MockInterview";
import AIResume from "./Jobseeker/pages/AIResume";
import AIAssistant from "./Jobseeker/pages/AIAssistant";
import SettingsSeeker from "./Jobseeker/pages/Settings";
import ProfilePage from "./Jobseeker/pages/ProfilePage";
import PricingPage from './Jobseeker/pages/PricingPage';

// --- Employer pages ---
import ProtectedRouteEmployer from "./Employer/ProtectedRoute";
import EmployerLanding from "./Employer/pages/LandingPage";
import EmployerJobs from "./Employer/pages/Jobs";
import EmployerCompanyPage from "./Employer/pages/Company";
import EmployerCandidates from "./Employer/pages/Candidates";
import EmployerSettingsPage from "./Employer/pages/Settings"; // new import
import EmployerAnalytics from "./Employer/pages/Analytics";
import EmployerPostJob from "./Employer/pages/PostJob";
import EmployerApplicants from "./Employer/pages/Applicants";

import "./index.css"; 

// Vite mode flags
const MODE = import.meta.env.MODE;
const DEV_JOBSEEKER = MODE === 'job-seeker';
const DEV_EMPLOYER = MODE === 'employer';

// Helper to detect seeker auth across common keys
function isSeeker() {
  if (typeof window === 'undefined') return false;
  const role = localStorage.getItem('role') || localStorage.getItem('auth_role') || localStorage.getItem('userType');
  const seekerFlag = localStorage.getItem('seeker_auth');
  const accountType = localStorage.getItem('accountType');
  return (
    seekerFlag === '1' ||
    role === 'jobseeker' ||
    role === 'seeker' ||
    accountType === 'jobseeker' ||
    !!localStorage.getItem('seekerToken')
  );
}

// NEW: Helper to detect employer auth across common keys
function isEmployer() {
  if (typeof window === 'undefined') return false;
  const role = localStorage.getItem('role') || localStorage.getItem('auth_role') || localStorage.getItem('userType');
  return (
    localStorage.getItem('employer_auth') === '1' ||
    role === 'employer' ||
    !!localStorage.getItem('employerToken')
  );
}

// Redirect helper: send to the right landing page
function DefaultRedirect() {
  return (
    <Navigate
      to={
        (DEV_EMPLOYER || isEmployer())
          ? "/employer/land"
          : (DEV_JOBSEEKER || isSeeker())
          ? "/seeker/land"
          : "/home"
      }
      replace
    />
  );
}

// When logged as seeker or in job-seeker mode, force /home -> /seeker/land
function HomeGate() {
  return (DEV_EMPLOYER || isEmployer())
    ? <Navigate to="/employer/land" replace />
    : (DEV_JOBSEEKER || isSeeker())
    ? <Navigate to="/seeker/land" replace />
    : <LandingPageGuest />;
}

// Quick gate to simulate a jobseeker login and redirect to seeker landing
function SeekerLoginGate() {
  React.useEffect(() => {
    localStorage.setItem('role', 'jobseeker');
    localStorage.setItem('seeker_auth', '1');
  }, []);
  return <Navigate to="/seeker/land" replace />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* -------- Guest routes -------- */}
        <Route
          path="/login"
          element={
            isEmployer()
              ? <Navigate to="/employer/land" replace />
              : isSeeker()
              ? <Navigate to="/seeker/land" replace />
              : <Login />
          }
        />
        <Route path="/register" element={<Register />} />
        {/* Guest alias: support /about -> /about-us */}
        <Route path="/about" element={<Navigate to="/about-us" replace />} />
        <Route path="/home" element={<HomeGate />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
      
   
        <Route path="/pricingguest" element={<PricingGuest />} />




        {/* Simulated jobseeker login -> sets flags then redirects */}
        <Route path="/login-as-jobseeker" element={<SeekerLoginGate />} />

        {/* Jobseeker aliases for unprefixed links coming from NavBar/SideBar */}
        <Route path="/land" element={<Navigate to="/seeker/land" replace />} />
        <Route path="/jobfinder" element={<Navigate to="/seeker/jobfinder" replace />} />
        <Route path="/mockinterview" element={<Navigate to="/seeker/mockinterview" replace />} />
        <Route path="/airesume" element={<Navigate to="/seeker/airesume" replace />} />
        <Route path="/aiassistant" element={<Navigate to="/seeker/aiassistant" replace />} />
        <Route path="/settings" element={<Navigate to="/seeker/settings" replace />} />
        <Route path="/profile" element={<Navigate to="/seeker/profile" replace />} />
        <Route path="/pricing" element={<Navigate to="/seeker/pricing" replace />} />
       
        
        {/* -------- Job Seeker routes -------- */}
        <Route
          path="/seeker/land"
          element={
            DEV_JOBSEEKER
              ? <LandingPageSeeker />
              : (
                <ProtectedRouteSeeker>
                  <LandingPageSeeker />
                </ProtectedRouteSeeker>
              )
          }
        />
        <Route
          path="/seeker/jobfinder"
          element={
            DEV_JOBSEEKER
              ? <JobFinder />
              : (
                <ProtectedRouteSeeker>
                  <JobFinder />
                </ProtectedRouteSeeker>
              )
          }
        />
        <Route
          path="/seeker/mockinterview"
          element={
            DEV_JOBSEEKER
              ? <MockInterview />
              : (
                <ProtectedRouteSeeker>
                  <MockInterview />
                </ProtectedRouteSeeker>
              )
          }
        />
        <Route
          path="/seeker/airesume"
          element={
            DEV_JOBSEEKER
              ? <AIResume />
              : (
                <ProtectedRouteSeeker>
                  <AIResume />
                </ProtectedRouteSeeker>
              )
          }
        />
        <Route
          path="/seeker/aiassistant"
          element={
            DEV_JOBSEEKER
              ? <AIAssistant />
              : (
                <ProtectedRouteSeeker>
                  <AIAssistant />
                </ProtectedRouteSeeker>
              )
          }
        />
        <Route
          path="/seeker/pricing"
          element={
            DEV_JOBSEEKER
              ? <PricingPage />
              : (
                <ProtectedRouteSeeker>
                  <PricingPage />
                </ProtectedRouteSeeker>
              )
          }
        />
        <Route
          path="/seeker/settings"
          element={
            DEV_JOBSEEKER
              ? <SettingsSeeker />
              : (
                <ProtectedRouteSeeker>
                  <SettingsSeeker />
                </ProtectedRouteSeeker>
              )
          }
        />
        <Route
          path="/seeker/profile"
          element={
            DEV_JOBSEEKER
              ? <ProfilePage />
              : (
                <ProtectedRouteSeeker>
                  <ProfilePage />
                </ProtectedRouteSeeker>
              )
          }
        />

        {/* -------- Employer routes -------- */}
        <Route
          path="/employer/land"
          element={
            DEV_EMPLOYER
              ? <EmployerLanding />
              : (
                <ProtectedRouteEmployer>
                  <EmployerLanding />
                </ProtectedRouteEmployer>
              )
          }
        />
        <Route
          path="/employer/jobs"
          element={
            DEV_EMPLOYER
              ? <EmployerJobs />
              : (
                <ProtectedRouteEmployer>
                  <EmployerJobs />
                </ProtectedRouteEmployer>
              )
          }
        />
        <Route
          path="/employer/company"
          element={
            DEV_EMPLOYER
              ? <EmployerCompanyPage />
              : (
                <ProtectedRouteEmployer>
                  <EmployerCompanyPage />
                </ProtectedRouteEmployer>
              )
          }
        />
        <Route
          path="/employer/candidates"
          element={
            DEV_EMPLOYER
              ? <EmployerCandidates />
              : (
                <ProtectedRouteEmployer>
                  <EmployerCandidates />
                </ProtectedRouteEmployer>
              )
          }
        />
        <Route
          path="/employer/settings"
          element={
            DEV_EMPLOYER
              ? <EmployerSettingsPage />
              : (
                <ProtectedRouteEmployer>
                  <EmployerSettingsPage />
                </ProtectedRouteEmployer>
              )
          }
        />
        <Route
          path="/employer/analytics"
          element={
            DEV_EMPLOYER
              ? <EmployerAnalytics />
              : (
                <ProtectedRouteEmployer>
                  <EmployerAnalytics />
                </ProtectedRouteEmployer>
              )
          }
        />
        <Route
          path="/employer/post-job"
          element={
            DEV_EMPLOYER
              ? <EmployerPostJob />
              : (
                <ProtectedRouteEmployer>
                  <EmployerPostJob />
                </ProtectedRouteEmployer>
              )
          }
        />
        <Route
          path="/employer/applicants"
          element={
            DEV_EMPLOYER
              ? <EmployerApplicants />
              : (
                <ProtectedRouteEmployer>
                  <EmployerApplicants />
                </ProtectedRouteEmployer>
              )
          }
        />

        {/* Optional alias */}
        <Route path="/employer" element={<Navigate to="/employer/land" replace />} />

        {/* -------- Default redirect -------- */}
        <Route path="/" element={<DefaultRedirect />} />
        <Route path="*" element={<DefaultRedirect />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;