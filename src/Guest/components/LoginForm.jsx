// Updated LoginForm.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginUser } from '../authentication/dummyauth';
import TFAVerification from '../components/TFAVerification';

const LoginForm = () => {
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState({
    username: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [tfaUser, setTfaUser] = useState(null);
  const [showTFAVerification, setShowTFAVerification] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!credentials.username || !credentials.password) {
      setError("Please fill in all fields");
      return;
    }

    const result = loginUser(credentials);

    if (result.error) {
      setError(result.error);
      return;
    }

    // Check if TFA is required
    if (result.requiresTFA) {
      setTfaUser(result.user);
      setShowTFAVerification(true);
      return;
    }

    // Redirect based on role (original logic)
    if (result.user.role === "seeker") {
      window.location.href = "http://localhost:3002/land";
    } else if (result.user.role === "employer") {
      window.location.href = "http://localhost:3001/land";
    }
  };

  const handleTFAVerificationComplete = (user) => {
    setShowTFAVerification(false);
    // Redirect based on role after successful TFA verification
    if (user.role === "seeker") {
      window.location.href = "http://localhost:3002/land";
    } else if (user.role === "employer") {
      window.location.href = "http://localhost:3001/land";
    }
  };

  const handleTFAVerificationBack = () => {
    setShowTFAVerification(false);
    setTfaUser(null);
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 md:gap-6">
        {error && (
          <div className="bg-red-500/20 backdrop-blur-sm border border-red-400/30 rounded-xl p-3">
            <p className="text-red-300 text-xs md:text-sm text-center drop-shadow-[0_0_4px_rgba(239,68,68,0.3)]">
              {error}
            </p>
          </div>
        )}
        
        {/* Rest of your existing form JSX remains the same */}
        <div>
          <p className="flex flex-start font-medium text-cyan-200 text-sm md:text-base mb-3 md:mb-4 drop-shadow-[0_0_4px_rgba(34,211,238,0.3)]">
            Username
          </p>
          <input
            type="text"
            placeholder="Enter your username"
            className="w-full p-3 md:p-4 bg-white/5 backdrop-blur-sm border border-cyan-400/30 rounded-full text-cyan-50 text-sm md:text-base focus:outline-none focus:border-cyan-300 focus:ring-2 focus:ring-cyan-500/20 transition-all duration-300 placeholder-cyan-200/50"
            value={credentials.username}
            onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
          />
        </div>
        
        <div className="relative">
          <p className="flex flex-start font-medium text-cyan-200 text-sm md:text-base mb-3 md:mb-4 drop-shadow-[0_0_4px_rgba(34,211,238,0.3)]">
            Password
          </p>
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            className="w-full p-3 md:p-4 bg-white/5 backdrop-blur-sm border border-cyan-400/30 rounded-full text-cyan-50 text-sm md:text-base pr-12 focus:outline-none focus:border-cyan-300 focus:ring-2 focus:ring-cyan-500/20 transition-all duration-300 placeholder-cyan-200/50"
            value={credentials.password}
            onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
          />
          <button
            type="button"
            onClick={togglePasswordVisibility}
            className="absolute right-4 top-11 md:top-14 text-cyan-300/70 hover:text-cyan-200 cursor-pointer transition-colors duration-300 backdrop-blur-sm bg-cyan-500/10 rounded-full p-1"
          >
            {showPassword ? (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 md:w-6 md:h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 md:w-6 md:h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
              </svg>
            )}
          </button>
        </div>

        <div className="flex justify-between items-center text-xs md:text-sm">
          <label className="flex items-center gap-2 cursor-pointer">
            <input 
              type="checkbox" 
              className="form-checkbox h-4 w-4 text-cyan-400 rounded border-cyan-400/50 bg-white/5 focus:ring-cyan-400 focus:ring-2 transition-all duration-300" 
            />
            <span className="text-cyan-200/80 drop-shadow-[0_0_3px_rgba(34,211,238,0.2)]">Remember me</span>
          </label>
          <a href="#" className="text-cyan-300 hover:text-cyan-200 transition-colors duration-300 drop-shadow-[0_0_3px_rgba(34,211,238,0.3)] hover:underline">
            Forgot password?
          </a>
        </div>

        <button
          type="submit"
          className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white p-3 md:p-4 rounded-full hover:from-cyan-500 hover:to-blue-500 transition-all duration-300 w-full font-medium text-base md:text-lg mt-2 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 border border-cyan-400/30 hover:scale-105"
        >
          Login
        </button>

        {/* Rest of your existing form JSX remains the same */}
      </form>

      {showTFAVerification && tfaUser && (
        <TFAVerification
          user={tfaUser}
          onVerificationComplete={handleTFAVerificationComplete}
          onBack={handleTFAVerificationBack}
        />
      )}
    </>
  );
};

export default LoginForm;