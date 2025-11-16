// guest/pages/PricingGuest.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const PricingGuest = () => {
  const navigate = useNavigate();
  const [isAnnual, setIsAnnual] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Trigger fade-in animation
    setTimeout(() => setIsLoaded(true), 100);
  }, []);

  const plans = [
    {
      id: 'basic',
      name: 'Starter AI',
      description: 'Perfect for job seekers starting their career journey',
      monthlyPrice: 9,
      yearlyPrice: 90,
      features: [
        'AI Resume Analysis',
        'Basic Job Matching',
        '5 AI-generated Cover Letters per month',
        'Email Support',
        'Standard Application Tracking'
      ],
      limitations: [
        'Limited to 50 job applications per month',
        'Basic resume templates only',
        'No priority support'
      ],
      popular: false,
      color: 'blue'
    },
    {
      id: 'pro',
      name: 'Career Pro',
      description: 'Advanced tools for serious job seekers',
      monthlyPrice: 29,
      yearlyPrice: 290,
      features: [
        'Everything in Starter',
        'Unlimited AI Cover Letters',
        'Advanced Job Matching Algorithm',
        'Interview AI Coach',
        'Salary Negotiation AI',
        'Resume ATS Optimization',
        'Priority Email & Chat Support',
        'Custom Resume Templates'
      ],
      limitations: [
        'Limited to 200 job applications per month',
        'No dedicated account manager'
      ],
      popular: true,
      color: 'cyan'
    },
    {
      id: 'enterprise',
      name: 'Career Elite',
      description: 'Complete career transformation suite',
      monthlyPrice: 79,
      yearlyPrice: 790,
      features: [
        'Everything in Pro',
        'Unlimited Job Applications',
        '1-on-1 Career Coaching Sessions',
        'LinkedIn Profile Optimization',
        'Personal Branding Package',
        'Dedicated Account Manager',
        'Custom AI Training on Your Profile',
        '24/7 Phone Support',
        'Advanced Analytics Dashboard'
      ],
      limitations: [],
      popular: false,
      color: 'purple'
    }
  ];

  const handleSelectPlan = (planId) => {
    // Redirect to login page with the intended plan
    localStorage.setItem('intendedPlan', planId);
    navigate('/login', { 
      state: { 
        from: '/pricing',
        message: 'Please log in to continue with your subscription'
      } 
    });
  };

  const handleGoBack = () => {
    navigate(-1); // Go back to previous page
  };

  const getPrice = (plan) => {
    return isAnnual ? plan.yearlyPrice : plan.monthlyPrice;
  };

  const getBillingPeriod = () => {
    return isAnnual ? 'year' : 'month';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-violet-700 to-slate-900 px-4 sm:px-6 lg:px-8">
      {/* Go Back Button */}
      <div className="max-w-7xl mx-auto pt-6">
        <button
          onClick={handleGoBack}
          className="flex items-center text-cyan-300 cursor-pointer lg:-translate-x-20 hover:text-cyan-200 transition-colors duration-300 mb-4 group"
        >
          <svg 
            className="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform duration-300" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back
        </button>
      </div>

      <div className={`max-w-7xl mx-auto transition-all duration-700 ${
        isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}>
        {/* Header */}
        <div className="text-center mb-16 pt-8">
          <h1 className="text-4xl font-bold text-white mb-4 transition-all duration-500 delay-200">
            Choose Your AI Career Assistant
          </h1>
          <p className="text-xl text-cyan-200 mb-8 max-w-3xl mx-auto transition-all duration-500 delay-300">
            Supercharge your job search with our AI-powered tools. 
            Find better jobs faster with personalized assistance.
          </p>
          
          {/* Guest-specific call to action */}
          <div className="bg-cyan-500/20 border border-cyan-400/30 rounded-xl p-4 max-w-2xl mx-auto mb-6 transition-all duration-500 delay-400">
            <p className="text-cyan-300 text-sm">
              🚀 <strong>Get started in minutes!</strong> Choose a plan and create your account 
              to unlock powerful AI career tools. Already have an account?{" "}
              <button 
                onClick={() => navigate('/login')}
                className="text-cyan-200 underline hover:text-cyan-100 transition-colors"
              >
                Sign in
              </button>
            </p>
          </div>
          
          {/* Billing Toggle */}
          <div className="flex items-center justify-center space-x-4 mb-8 transition-all duration-500 delay-500">
            <span className={`text-lg ${!isAnnual ? 'text-white font-semibold' : 'text-gray-400'}`}>
              Monthly
            </span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className={`relative cursor-pointer inline-flex h-6 w-12 items-center rounded-full transition-colors ${
                isAnnual ? 'bg-cyan-500' : 'bg-gray-600'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  isAnnual ? 'translate-x-7' : 'translate-x-1'
                }`}
              />
            </button>
            <span className={`text-lg ${isAnnual ? 'text-white font-semibold' : 'text-gray-400'}`}>
              Annual <span className="text-green-400 text-sm">(Save 17%)</span>
            </span>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto pb-12">
          {plans.map((plan, index) => (
            <div
              key={plan.id}
              className={`relative rounded-2xl p-8 backdrop-blur-sm border-2 transition-all duration-500 hover:scale-105 ${
                plan.popular
                  ? 'border-cyan-400 bg-cyan-500/10 shadow-2xl shadow-cyan-500/25'
                  : 'border-white/10 bg-white/5'
              } ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{
                transitionDelay: isLoaded ? `${300 + index * 100}ms` : '0ms'
              }}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 transition-all duration-500 delay-700">
                  <span className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    MOST POPULAR
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-white mb-2 transition-all duration-300">{plan.name}</h3>
                <p className="text-cyan-200 text-sm mb-4 transition-all duration-300 delay-100">{plan.description}</p>
                
                <div className="mb-4 transition-all duration-300 delay-200">
                  <span className="text-4xl font-bold text-white">
                    ${getPrice(plan)}
                  </span>
                  <span className="text-gray-400">/{getBillingPeriod()}</span>
                </div>
                
                {isAnnual && (
                  <p className="text-green-400 text-sm transition-all duration-300 delay-300">
                    Save ${plan.monthlyPrice * 12 - plan.yearlyPrice} per year
                  </p>
                )}
              </div>

              <div className="mb-6 transition-all duration-300 delay-300">
                <h4 className="text-white font-semibold mb-3">Features:</h4>
                <ul className="space-y-2">
                  {plan.features.map((feature, featureIndex) => (
                    <li 
                      key={featureIndex} 
                      className="flex items-center text-cyan-100 text-sm transition-all duration-300"
                      style={{
                        transitionDelay: isLoaded ? `${400 + featureIndex * 50}ms` : '0ms'
                      }}
                    >
                      <svg className="w-4 h-4 text-green-400 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {plan.limitations.length > 0 && (
                <div className="mb-6 transition-all duration-300 delay-500">
                  <h4 className="text-gray-400 font-semibold mb-3">Limitations:</h4>
                  <ul className="space-y-2">
                    {plan.limitations.map((limitation, limitationIndex) => (
                      <li 
                        key={limitationIndex} 
                        className="flex items-center text-gray-400 text-sm transition-all duration-300"
                        style={{
                          transitionDelay: isLoaded ? `${500 + limitationIndex * 50}ms` : '0ms'
                        }}
                      >
                        <svg className="w-4 h-4 text-gray-500 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                        </svg>
                        {limitation}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <button
                onClick={() => handleSelectPlan(plan.id)}
                className={`w-full cursor-pointer py-3 px-6 rounded-full font-semibold transition-all duration-300 delay-600 ${
                  plan.popular
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white hover:from-cyan-600 hover:to-blue-600 shadow-lg shadow-cyan-500/25'
                    : 'bg-white/10 text-white border border-white/20 hover:bg-white/20'
                }`}
              >
                {plan.popular ? 'Get Started' : 'Choose Plan'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PricingGuest;