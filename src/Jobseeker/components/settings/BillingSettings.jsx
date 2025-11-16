// components/settings/BillingSettings.js
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function BillingSettings({ isVisible, toast }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [subscription, setSubscription] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Get current user from localStorage
    const user = JSON.parse(localStorage.getItem('loggedUser') || '{}');
    setCurrentUser(user);
    setSubscription(user.subscription || { plan: 'free', status: 'inactive' });
  }, []);

  const plans = {
    free: {
      name: 'Free Plan',
      price: 0,
      features: ['Basic Resume Analysis', 'Limited Job Matching', '3 Cover Letters per month'],
      color: 'gray'
    },
    basic: {
      name: 'Starter AI',
      price: 9,
      features: ['AI Resume Analysis', 'Basic Job Matching', '5 AI Cover Letters/month'],
      color: 'blue'
    },
    pro: {
      name: 'Career Pro',
      price: 29,
      features: ['Unlimited Cover Letters', 'Interview AI Coach', 'ATS Optimization'],
      color: 'cyan'
    },
    enterprise: {
      name: 'Career Elite',
      price: 79,
      features: ['1-on-1 Coaching', 'Dedicated Manager', 'Custom AI Training'],
      color: 'purple'
    }
  };

  const handleUpgrade = () => {
    navigate('/pricing');
  };

  const handleManageSubscription = () => {
    toast('Subscription management portal would open here');
    // In a real app, this would redirect to Stripe Customer Portal
  };

  const handleCancelSubscription = async () => {
    if (!window.confirm('Are you sure you want to cancel your subscription? You will lose access to premium features at the end of your billing period.')) {
      return;
    }

    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Update user subscription
    const user = JSON.parse(localStorage.getItem('loggedUser') || '{}');
    const updatedUser = {
      ...user,
      subscription: {
        ...user.subscription,
        status: 'cancelled',
        cancelledAt: new Date().toISOString()
      }
    };
    
    localStorage.setItem('loggedUser', JSON.stringify(updatedUser));
    setCurrentUser(updatedUser);
    setSubscription(updatedUser.subscription);
    
    setIsLoading(false);
    toast('Subscription cancelled successfully');
  };

  const handleUpdatePayment = () => {
    toast('Payment method update flow would open here');
    // In a real app, this would open Stripe payment method update
  };

  const getPlanColor = (planId) => {
    const plan = plans[planId] || plans.free;
    return plan.color;
  };

  const getNextBillingDate = () => {
    if (!subscription?.startDate) return 'N/A';
    
    const startDate = new Date(subscription.startDate);
    const nextDate = new Date(subscription.isAnnual 
      ? startDate.setFullYear(startDate.getFullYear() + 1)
      : startDate.setMonth(startDate.getMonth() + 1)
    );
    
    return nextDate.toLocaleDateString();
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      active: { color: 'bg-green-500/20 border-green-400/30 text-green-300', text: 'Active' },
      cancelled: { color: 'bg-yellow-500/20 border-yellow-400/30 text-yellow-300', text: 'Cancelled' },
      expired: { color: 'bg-red-500/20 border-red-400/30 text-red-300', text: 'Expired' },
      inactive: { color: 'bg-gray-500/20 border-gray-400/30 text-gray-300', text: 'Inactive' }
    };
    
    const config = statusConfig[status] || statusConfig.inactive;
    
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium border ${config.color}`}>
        {config.text}
      </span>
    );
  };

  if (!currentUser) {
    return (
      <section className={`
        w-full bg-white/5 backdrop-blur-lg rounded-2xl border border-cyan-400/20 p-6
        transform transition-all duration-700 ease-out
        ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'}
      `}>
        <div className="animate-pulse">
          <div className="h-6 bg-white/10 rounded w-1/3 mb-4"></div>
          <div className="space-y-3">
            <div className="h-4 bg-white/10 rounded"></div>
            <div className="h-4 bg-white/10 rounded w-2/3"></div>
          </div>
        </div>
      </section>
    );
  }

  const currentPlan = plans[subscription?.plan] || plans.free;

  return (
    <section className={`
      w-full bg-white/5 backdrop-blur-lg rounded-2xl border border-cyan-400/20 p-5 sm:p-6
      transform transition-all duration-700 ease-out
      ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'}
    `}>
      <h3 className="text-cyan-100 text-xl font-semibold mb-6">Subscription & Billing</h3>
      
      {/* Current Plan Overview */}
      <div className="bg-gradient-to-br from-slate-800/50 to-cyan-900/20 border border-cyan-400/20 rounded-xl p-6 mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h4 className="text-cyan-100 text-lg font-semibold">{currentPlan.name}</h4>
              {getStatusBadge(subscription?.status)}
            </div>
            <p className="text-cyan-200 text-sm">
              {subscription?.plan === 'free' 
                ? 'Enjoy basic features forever'
                : `$${currentPlan.price}/${subscription?.isAnnual ? 'year' : 'month'}`
              }
            </p>
          </div>
          <div className="text-right">
            {subscription?.status === 'active' && subscription?.plan !== 'free' && (
              <p className="text-cyan-200 text-sm">
                Next billing: {getNextBillingDate()}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Plan Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        <div className="bg-white/5 border border-cyan-400/20 rounded-xl p-4">
          <div className="text-cyan-200 text-sm mb-1">Current Plan</div>
          <div className="text-cyan-100 font-semibold text-lg">{currentPlan.name}</div>
          <div className="text-cyan-300/80 text-sm mt-1">
            {subscription?.plan === 'free' ? 'Free forever' : `$${currentPlan.price}/${subscription?.isAnnual ? 'year' : 'month'}`}
          </div>
        </div>
        
        <div className="bg-white/5 border border-cyan-400/20 rounded-xl p-4">
          <div className="text-cyan-200 text-sm mb-1">Billing Cycle</div>
          <div className="text-cyan-100 font-semibold text-lg">
            {subscription?.isAnnual ? 'Annual' : subscription?.plan === 'free' ? 'N/A' : 'Monthly'}
          </div>
          {subscription?.isAnnual && (
            <div className="text-green-400 text-xs mt-1">Save 17% with annual billing</div>
          )}
        </div>
        
        <div className="bg-white/5 border border-cyan-400/20 rounded-xl p-4">
          <div className="text-cyan-200 text-sm mb-1">Status</div>
          <div className="flex items-center gap-2">
            {getStatusBadge(subscription?.status)}
            {subscription?.status === 'cancelled' && (
              <span className="text-cyan-200/70 text-xs">
                Ends {subscription?.trialEnds ? new Date(subscription.trialEnds).toLocaleDateString() : 'soon'}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Current Plan Features */}
      <div className="bg-white/5 border border-cyan-400/20 rounded-xl p-4 mb-6">
        <h5 className="text-cyan-100 font-semibold mb-3">Plan Features</h5>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {currentPlan.features.map((feature, index) => (
            <li key={index} className="flex items-center text-cyan-200 text-sm">
              <svg className="w-4 h-4 text-green-400 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              {feature}
            </li>
          ))}
        </ul>
      </div>

      {/* Payment Method (for paid plans) */}
      {subscription?.plan !== 'free' && (
        <div className="bg-white/5 border border-cyan-400/20 rounded-xl p-4 mb-6">
          <div className="flex items-center justify-between mb-3">
            <h5 className="text-cyan-100 font-semibold">Payment Method</h5>
            <button
              onClick={handleUpdatePayment}
              className="text-cyan-300 hover:text-cyan-200 text-sm border border-cyan-400/30 px-3 py-1 rounded-full hover:bg-cyan-500/10 transition"
            >
              Update
            </button>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-6 bg-gradient-to-r from-blue-500 to-purple-500 rounded flex items-center justify-center">
              <span className="text-white text-xs font-bold">VC</span>
            </div>
            <div>
              <div className="text-cyan-100 font-semibold">Visa •••• 4242</div>
              <div className="text-cyan-200/70 text-sm">Expires 12/2024</div>
            </div>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-3">
        {subscription?.plan === 'free' ? (
          <button 
            onClick={handleUpgrade}
            className="px-5 py-2.5 rounded-full text-sm text-white bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 transition-all duration-300 flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Upgrade Plan
          </button>
        ) : (
          <>
            <button 
              onClick={handleManageSubscription}
              className="px-4 py-2.5 rounded-full text-sm text-cyan-100 border border-cyan-400/30 hover:bg-cyan-500/10 transition"
            >
              Manage Subscription
            </button>
            <button 
              onClick={handleUpgrade}
              className="px-4 py-2.5 rounded-full text-sm text-cyan-100 border border-cyan-400/30 hover:bg-cyan-500/10 transition"
            >
              Change Plan
            </button>
          </>
        )}
        
        <button 
          onClick={() => toast('Billing history would open here')}
          className="px-4 py-2.5 rounded-full text-sm text-cyan-100 border border-cyan-400/30 hover:bg-cyan-500/10 transition"
        >
          Billing History
        </button>
        
        {subscription?.plan !== 'free' && subscription?.status === 'active' && (
          <button 
            onClick={handleCancelSubscription}
            disabled={isLoading}
            className="px-4 py-2.5 rounded-full text-sm text-rose-100 border border-rose-400/30 hover:bg-rose-500/10 transition disabled:opacity-50 ml-auto flex items-center gap-2"
          >
            {isLoading ? (
              <>
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-rose-100" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Cancelling...
              </>
            ) : (
              'Cancel Subscription'
            )}
          </button>
        )}
      </div>

      {/* Trial Notice */}
      {subscription?.trialEnds && new Date(subscription.trialEnds) > new Date() && (
        <div className="mt-4 bg-blue-500/20 border border-blue-400/30 rounded-lg p-3">
          <p className="text-blue-300 text-sm">
            🎉 Your free trial ends on {new Date(subscription.trialEnds).toLocaleDateString()}. 
            Upgrade anytime to keep your premium features.
          </p>
        </div>
      )}
    </section>
  );
}