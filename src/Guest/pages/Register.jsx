import React from 'react';
import { useNavigate } from 'react-router-dom';
import RegisterForm from '../components/RegisterForm';
import educ from '../assets/happy-students-sitting-studying-outdoors-while-talking.jpg';

export default function Register() {
  const navigate = useNavigate();

  const handleLoginClick = () => {
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-cyan-900 relative overflow-hidden">


      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -left-20 w-60 h-60 bg-cyan-500/10 rounded-full blur-xl animate-float-slow"></div>
        <div className="absolute top-40 -right-10 w-40 h-40 bg-blue-500/10 rounded-full blur-xl animate-float-medium"></div>
        <div className="absolute bottom-20 left-10 w-32 h-32 bg-cyan-400/10 rounded-full blur-xl animate-float-slow"></div>
        
      
        <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.03)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
      </div>

      <div className="min-h-screen flex flex-col md:flex-row relative z-10">

        {/* Left side with image */}
        <div className="w-full md:w-1/2 bg-cover bg-center overflow-hidden relative p-3 md:p-5 h-[30vh] md:h-auto">
          <div className="w-full h-full relative rounded-3xl overflow-hidden border border-cyan-400/30 shadow-2xl shadow-cyan-500/20">
            <img 
              src={educ} 
              alt="Happy students studying together" 
              className='w-full h-full object-cover'
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-transparent"></div>
            <div className="absolute bottom-10 left-10 text-white">
              <h2 className="text-2xl lg:text-3xl font-bold drop-shadow-[0_0_10px_rgba(34,211,238,0.3)]">
                Join Recrutopia
              </h2>
              <p className="text-cyan-200 text-base lg:text-lg mt-2 drop-shadow-[0_0_8px_rgba(34,211,238,0.2)]">
                Start your career journey today
              </p>
            </div>
          </div>
        </div>

        {/* Right side with form */}
        <div className="w-full md:w-1/2 flex flex-col justify-center items-center px-4 sm:px-8 md:px-16 py-8">
          <div className="text-center mb-6 md:mb-8">
            <h1 className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-cyan-500 text-xl sm:text-2xl font-bold mb-2 tracking-tight">
              Create Your Account!
            </h1>
          </div>

          {/* Login/Register Toggle */}
          <div className="flex justify-between max-w-[320px] sm:max-w-[360px] h-12 sm:h-14 mb-6 space-x-2 sm:space-x-4 bg-white/10 backdrop-blur-lg rounded-full border border-cyan-400/20 shadow-lg shadow-cyan-500/10">
            <div className='pt-1.5 sm:pt-2 pl-1 sm:pl-2'>
              <button 
                onClick={handleLoginClick} 
                className="px-4 sm:px-8 py-1.5 sm:py-2 text-cyan-100 rounded-full text-sm sm:text-base font-medium hover:text-cyan-300 transition-all duration-300 hover:bg-cyan-500/10"
              >
                Login
              </button>
            </div>
            <div className='pt-1.5 sm:pt-2 pr-1 sm:pr-2'>
              <button className="px-4 sm:px-8 py-1.5 sm:py-2 bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-full text-sm sm:text-base font-medium transition-all duration-300 shadow-lg shadow-cyan-500/25">
                Register
              </button>
            </div>
          </div>
          
          <div className="w-full max-w-[320px] sm:max-w-[360px] md:max-w-md pt-4 md:pt-5">
            <p className="text-cyan-100/80 text-xs sm:text-sm mb-4 md:mb-6 pb-3 md:pb-5 text-center leading-relaxed drop-shadow-[0_0_5px_rgba(34,211,238,0.2)]">
              Join thousands of professionals and unlock your career potential. Create your profile and discover opportunities tailored to your skills.
            </p>

       
            <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-cyan-400/20 shadow-2xl shadow-cyan-500/10">
              <RegisterForm />
            </div>
          </div>
        </div>
      </div>

      {/* Custom animations */}
      <style jsx>{`
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(-20px) translateX(10px); }
        }
        @keyframes float-medium {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(-15px) translateX(-8px); }
        }
        .animate-float-slow {
          animation: float-slow 8s ease-in-out infinite;
        }
        .animate-float-medium {
          animation: float-medium 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}