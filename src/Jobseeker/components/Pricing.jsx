// components/Jobseeker/pages/PricingPage.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// Mock Stripe Card Input Component
const MockCardElement = ({ value, onChange }) => {
  const [cardNumber, setCardNumber] = useState('4242 4242 4242 4242');
  const [expiry, setExpiry] = useState('12/34');
  const [cvc, setCvc] = useState('123');

  useEffect(() => {
    onChange({
      cardNumber,
      expiry,
      cvc,
      complete: true
    });
  }, [cardNumber, expiry, cvc, onChange]);

  return (
    <div className="space-y-3">
      <div>
        <label className="text-cyan-200 text-sm mb-1 block">Card Number</label>
        <input
          type="text"
          value={cardNumber}
          onChange={(e) => setCardNumber(e.target.value)}
          className="w-full bg-white/10 border border-white/20 rounded-lg p-3 text-white font-mono"
          placeholder="4242 4242 4242 4242"
        />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-cyan-200 text-sm mb-1 block">Expiry Date</label>
          <input
            type="text"
            value={expiry}
            onChange={(e) => setExpiry(e.target.value)}
            className="w-full bg-white/10 border border-white/20 rounded-lg p-3 text-white"
            placeholder="MM/YY"
          />
        </div>
        <div>
          <label className="text-cyan-200 text-sm mb-1 block">CVC</label>
          <input
            type="text"
            value={cvc}
            onChange={(e) => setCvc(e.target.value)}
            className="w-full bg-white/10 border border-white/20 rounded-lg p-3 text-white"
            placeholder="123"
          />
        </div>
      </div>
    </div>
  );
};

// Mock Payment Form Component
const MockPaymentForm = ({ 
  selectedPlan, 
  isAnnual, 
  onSuccess, 
  onCancel,
  planData 
}) => {
  const [processing, setProcessing] = useState(false);
  const [cardData, setCardData] = useState(null);

  const handleSubmit = async (event) => {
    event.preventDefault();
    
    if (!cardData?.complete) {
      alert('Please fill in all card details');
      return;
    }

    setProcessing(true);

    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Simulate successful payment
    onSuccess();
    setProcessing(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-4">
        <div className="bg-white/5 rounded-xl p-4 border border-cyan-400/20">
          <h3 className="text-white font-semibold mb-2">{planData.name}</h3>
          <p className="text-cyan-200 text-sm mb-2">{planData.description}</p>
          <div className="text-white text-xl font-bold">
            ${isAnnual ? planData.yearlyPrice : planData.monthlyPrice}/
            {isAnnual ? 'year' : 'month'}
            {isAnnual && (
              <span className="text-green-400 text-sm ml-2">(Save 17%)</span>
            )}
          </div>
        </div>

        <div className="space-y-3">
          <label className="text-white font-semibold text-sm">
            Card Details
          </label>
          <div className="bg-white/10 rounded-lg p-4 border border-white/20">
            <MockCardElement value={cardData} onChange={setCardData} />
          </div>
        </div>

        {/* Demo Card Helper */}
        <div className="bg-cyan-500/10 border border-cyan-400/30 rounded-lg p-4">
          <h4 className="text-cyan-200 text-sm font-semibold mb-2">
            💡 Demo Card Details (Editable)
          </h4>
          <div className="text-xs text-cyan-300">
            Feel free to edit the card fields above. Any values will work in this demo.
          </div>
        </div>
      </div>

      <div className="flex gap-3">
        <button
          type="button"
          onClick={onCancel}
          disabled={processing}
          className="flex-1 p-3 border border-cyan-400/30 text-cyan-300 rounded-full hover:bg-white/5 transition-all disabled:opacity-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={processing}
          className="flex-1 p-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-full hover:from-cyan-600 hover:to-blue-600 transition-all disabled:opacity-50 flex items-center justify-center"
        >
          {processing ? (
            <>
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Processing...
            </>
          ) : (
            `Pay $${isAnnual ? planData.yearlyPrice : planData.monthlyPrice}`
          )}
        </button>
      </div>

      <p className="text-gray-400 text-xs text-center">
        🎯 This is a frontend demo. No real payments are processed.
      </p>
    </form>
  );
};

// Main Pricing Page Component - JOBSEEKER DASHBOARD VERSION ONLY
const PricingPage = () => {
  const navigate = useNavigate();
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [isAnnual, setIsAnnual] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Check if user is logged in
    const user = JSON.parse(localStorage.getItem('loggedUser') || '{}');
    if (user.username) {
      setCurrentUser(user);
    }

    // Check if there's an intended plan from login redirect
    const intendedPlan = localStorage.getItem('intendedPlan');
    if (intendedPlan && user.username) {
      setSelectedPlan(intendedPlan);
      setShowPaymentModal(true);
      localStorage.removeItem('intendedPlan');
    }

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
    // Since this is jobseeker dashboard only, user should already be logged in
    const user = JSON.parse(localStorage.getItem('loggedUser') || '{}');
    
    if (!user || !user.username) {
      // This shouldn't happen in dashboard, but as fallback
      localStorage.setItem('intendedPlan', planId);
      navigate('/login', { 
        state: { 
          from: '/seeker/pricing',
          message: 'Please log in to continue with your subscription'
        } 
      });
      return;
    }

    setSelectedPlan(planId);
    setShowPaymentModal(true);
  };

  const handlePaymentSuccess = () => {
    updateUserSubscription(selectedPlan);
    setShowPaymentModal(false);
    
    const selectedPlanData = plans.find(plan => plan.id === selectedPlan);
    alert(`🎉 Success! You've subscribed to ${selectedPlanData.name}. You now have access to premium features!`);
    
    // Redirect to seeker dashboard
    navigate('/seeker/land');
  };

  const updateUserSubscription = (planId) => {
    const user = JSON.parse(localStorage.getItem('loggedUser') || '{}');
    const updatedUser = {
      ...user,
      subscription: {
        plan: planId,
        status: 'active',
        startDate: new Date().toISOString(),
        isAnnual: isAnnual,
        trialEnds: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
      }
    };
    localStorage.setItem('loggedUser', JSON.stringify(updatedUser));
    setCurrentUser(updatedUser);
    
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const userIndex = users.findIndex(u => u.username === user.username);
    if (userIndex !== -1) {
      users[userIndex].subscription = updatedUser.subscription;
      localStorage.setItem('users', JSON.stringify(users));
    }
  };

  const getPrice = (plan) => {
    return isAnnual ? plan.yearlyPrice : plan.monthlyPrice;
  };

  const getBillingPeriod = () => {
    return isAnnual ? 'year' : 'month';
  };

  const selectedPlanData = selectedPlan ? plans.find(plan => plan.id === selectedPlan) : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-700 to-slate-900 px-4 sm:px-6 lg:px-8">
      <div className={`max-w-7xl mx-auto mt-20 transition-all duration-700 ${
        isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}>
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-white mb-4 transition-all duration-500 delay-200">
            Choose Your AI Career Assistant
          </h1>
          <p className="text-xl text-cyan-200 mb-8 max-w-3xl mx-auto transition-all duration-500 delay-300">
            Supercharge your job search with our AI-powered tools. 
            Find better jobs faster with personalized assistance.
          </p>
          
          {/* User subscription notice */}
          {currentUser && currentUser.subscription && (
            <div className="bg-green-500/20 border border-green-400/30 rounded-xl p-4 max-w-md mx-auto mb-6 transition-all duration-500 delay-400">
              <p className="text-green-300 text-sm">
                🎉 You're currently on the <strong>{currentUser.subscription.plan}</strong> plan
              </p>
            </div>
          )}
          
          {/* Billing Toggle */}
          <div className="flex items-center justify-center space-x-4 mb-8 transition-all duration-500 delay-500">
            <span className={`text-lg ${!isAnnual ? 'text-white font-semibold' : 'text-gray-400'}`}>
              Monthly
            </span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className={`relative inline-flex h-6 w-12 items-center rounded-full transition-colors ${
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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={plan.id}
              className={`relative rounded-2xl p-8 backdrop-blur-sm border-2 transition-all duration-500 hover:scale-105 ${
                plan.popular
                  ? 'border-cyan-400 bg-cyan-500/10 shadow-2xl shadow-cyan-500/25'
                  : 'border-white/10 bg-white/5'
              } ${
                currentUser?.subscription?.plan === plan.id ? 'ring-2 ring-green-400' : ''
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

              {currentUser?.subscription?.plan === plan.id && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 transition-all duration-500 delay-800">
                  <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                    CURRENT PLAN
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
                disabled={currentUser?.subscription?.plan === plan.id}
                className={`w-full py-3 px-6 rounded-full font-semibold transition-all duration-300 delay-600 ${
                  currentUser?.subscription?.plan === plan.id
                    ? 'bg-gray-600 text-gray-300 cursor-not-allowed'
                    : plan.popular
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white hover:from-cyan-600 hover:to-blue-600 shadow-lg shadow-cyan-500/25'
                    : 'bg-white/10 text-white border border-white/20 hover:bg-white/20'
                }`}
              >
                {currentUser?.subscription?.plan === plan.id
                  ? 'Current Plan'
                  : plan.popular
                  ? 'Get Started'
                  : 'Choose Plan'}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Mock Payment Modal */}
      {showPaymentModal && selectedPlanData && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className={`bg-slate-800 border border-cyan-400/30 rounded-2xl p-6 max-w-md w-full transition-all duration-500 ${
            showPaymentModal ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}>
            <h2 className="text-2xl font-bold text-white mb-6 transition-all duration-300">
              Complete Your Subscription
            </h2>
            
            <MockPaymentForm
              selectedPlan={selectedPlan}
              isAnnual={isAnnual}
              planData={selectedPlanData}
              onSuccess={handlePaymentSuccess}
              onCancel={() => setShowPaymentModal(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default PricingPage;