import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { registerUser } from "../authentication/dummyauth";

const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const RegisterForm = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState(''); // 'seeker' | 'employer'
  const [error, setError] = useState('');
  const [credentials, setCredentials] = useState({
    emailadress: '',
    username: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);


const handleSubmit = (e) => {
  e.preventDefault();

  if (!credentials.emailadress || !credentials.username || !credentials.password) {
    setError("Please fill in all fields");
    return;
  }
  if (!isValidEmail(credentials.emailadress)) {
    setError("Please enter a valid email address");
    return;
  }
  if (!role) {
    setError("Please select a role");
    return;
  }

  const result = registerUser({
    ...credentials,
    role
  });

  if (result.error) {
    setError(result.error);
  } else {
    navigate("/login");
  }
};


  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 sm:gap-6">
      {error && (
        <div className="bg-red-500/20 backdrop-blur-sm border border-red-400/30 rounded-xl p-3">
          <p className="text-red-300 text-xs sm:text-sm text-center drop-shadow-[0_0_4px_rgba(239,68,68,0.3)]">
            {error}
          </p>
        </div>
      )}

      {/* Role selection - just above the email field */}
      <div className="rounded-xl p-4 border border-cyan-400/20 bg-white/5">
    
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => { setRole('seeker'); setError(''); }}
            className={`rounded-xl px-4 py-3 text-sm font-medium transition-all border
              ${role === 'seeker'
                ? 'bg-cyan-500/20 border-cyan-400/40 ring-2 ring-cyan-400 text-cyan-100'
                : 'bg-white/5 border-cyan-400/20 hover:bg-white/10 text-cyan-200'}
            `}
          >
            Job Seeker
          </button>
          <button
            type="button"
            onClick={() => { setRole('employer'); setError(''); }}
            className={`rounded-xl px-4 py-3 text-sm font-medium transition-all border
              ${role === 'employer'
                ? 'bg-gradient-to-r from-purple-500/20 to-pink-500/20 border-cyan-400/40 ring-2 ring-blue-400 text-cyan-100'
                : 'bg-white/5 border-cyan-400/20 hover:bg-white/10 text-cyan-200'}
            `}
          >
            Employer
          </button>
        </div>
      </div>

      <div>
        
        <p className="text-sm sm:text-base font-medium mb-2 sm:mb-4 text-cyan-200 drop-shadow-[0_0_4px_rgba(34,211,238,0.3)]">
          Email Address
        </p>
        <input
          type="email"
          placeholder="Enter your email address"
          className="w-full p-3 sm:p-4 bg-white/5 backdrop-blur-sm border border-cyan-400/30 rounded-full text-cyan-50 text-sm sm:text-base focus:outline-none focus:border-cyan-300 focus:ring-2 focus:ring-cyan-500/20 transition-all duration-300 placeholder-cyan-200/50"
          value={credentials.emailadress}
          onChange={(e) => setCredentials({ ...credentials, emailadress: e.target.value })}
        />
      </div>

      <div>
        <p className="text-sm sm:text-base font-medium mb-2 sm:mb-4 text-cyan-200 drop-shadow-[0_0_4px_rgba(34,211,238,0.3)]">
          Username
        </p>
        <input
          type="text"
          placeholder="Enter your username"
          className="w-full p-3 sm:p-4 bg-white/5 backdrop-blur-sm border border-cyan-400/30 rounded-full text-cyan-50 text-sm sm:text-base focus:outline-none focus:border-cyan-300 focus:ring-2 focus:ring-cyan-500/20 transition-all duration-300 placeholder-cyan-200/50"
          value={credentials.username}
          onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
        />
      </div>

      <div className="relative">
        <p className="text-sm sm:text-base font-medium mb-2 sm:mb-4 text-cyan-200 drop-shadow-[0_0_4px_rgba(34,211,238,0.3)]">
          Password
        </p>
        <input
          type={showPassword ? "text" : "password"}
          placeholder="Enter your password"
          className="w-full p-3 sm:p-4 bg-white/5 backdrop-blur-sm border border-cyan-400/30 rounded-full text-cyan-50 text-sm sm:text-base pr-12 focus:outline-none focus:border-cyan-300 focus:ring-2 focus:ring-cyan-500/20 transition-all duration-300 placeholder-cyan-200/50"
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

      {/* Terms and conditions */}
      <label className="flex items-start gap-3 cursor-pointer">
        <input 
          type="checkbox" 
          className="form-checkbox h-4 w-4 text-cyan-400 rounded border-cyan-400/50 bg-white/5 focus:ring-cyan-400 focus:ring-2 transition-all duration-300 mt-0.5" 
        />
        <span className="text-cyan-200/80 text-xs sm:text-sm drop-shadow-[0_0_3px_rgba(34,211,238,0.2)]">
          I agree to the <a href="#" className="text-cyan-300 hover:text-cyan-200 underline">Terms of Service</a> and <a href="#" className="text-cyan-300 hover:text-cyan-200 underline">Privacy Policy</a>
        </span>
      </label>

      <button
        type="submit"
        className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white p-3 sm:p-4 rounded-full hover:from-cyan-500 hover:to-blue-500 transition-all duration-300 w-full font-medium text-sm sm:text-lg mt-2 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 border border-cyan-400/30 hover:scale-105"
      >
        Create Account
      </button>

      {/*  signup options okhrin */}
      <div className="relative flex items-center justify-center mt-2">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-cyan-400/20"></div>
        </div>
        <div className="relative bg-transparent px-4 text-sm">
          <span className="text-cyan-200/60 drop-shadow-[0_0_3px_rgba(34,211,238,0.2)]">Or sign up with</span>
        </div>
      </div>

      <div className="flex justify-center gap-4">
        <button
          type="button"
          className="flex-1 p-3 bg-white/5 backdrop-blur-sm border border-cyan-400/20 rounded-xl hover:border-cyan-300/40 hover:bg-cyan-500/10 transition-all duration-300 flex items-center justify-center gap-2"
        >
          <svg className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-200" viewBox="0 0 24 24">
            <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          <span className="text-cyan-200 text-xs sm:text-sm">Google</span>
        </button>
        <button
          type="button"
          className="flex-1 p-3 bg-white/5 backdrop-blur-sm border border-cyan-400/20 rounded-xl hover:border-cyan-300/40 hover:bg-cyan-500/10 transition-all duration-300 flex items-center justify-center gap-2"
        >
          <svg className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-200" viewBox="0 0 24 24">
            <path fill="currentColor" d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
          </svg>
          <span className="text-cyan-200 text-xs sm:text-sm">Twitter</span>
        </button>
      </div>
    </form>
  );
};

export default RegisterForm;