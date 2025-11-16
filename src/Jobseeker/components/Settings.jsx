// components/settings/Settings.js
import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import ProfileSettings from '../../Jobseeker/components/settings/ProfileSettings';
import SecuritySettings from '../../Jobseeker/components/settings/SecuritySettings';
import AISettings from '../../Jobseeker/components/settings/AISettings';
import JobSettings from '../../Jobseeker/components/settings/JobSettings';
import NotificationSettings from '../../Jobseeker/components/settings/NotifactionSettings';
import BillingSettings from '../../Jobseeker/components/settings/BillingSettings';
import IntegrationSettings from '../../Jobseeker/components/settings/IntegrationSettings';
import DeveloperSettings from '../../Jobseeker/components/settings/DevelopperSettings';

export default function Settings({ activeTab = 'profile' }) {
  const [isVisible, setIsVisible] = useState(false);
  const location = useLocation();
  const [message, setMessage] = useState("");

  useEffect(() => {
    setIsVisible(false);
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 50);
    return () => clearTimeout(timer);
  }, [location.pathname, activeTab]);

  const toast = (msg) => {
    setMessage(msg);
    setTimeout(() => setMessage(""), 2200);
  };

  const allowed = ['profile','security','ai','jobs','notifications','billing','integrations','developer'];
  const tab = allowed.includes(activeTab) ? activeTab : 'profile';

  const handleSave = (e) => {
    e.preventDefault();
    toast("Settings saved");
  };

  const renderTabContent = () => {
    const commonProps = {
      isVisible,
      toast
    };

    switch(tab) {
      case 'profile':
        return <ProfileSettings {...commonProps} />;
      case 'security':
        return <SecuritySettings {...commonProps} />;
      case 'ai':
        return <AISettings {...commonProps} />;
      case 'jobs':
        return <JobSettings {...commonProps} />;
      case 'notifications':
        return <NotificationSettings {...commonProps} />;
      case 'billing':
        return <BillingSettings {...commonProps} />;
      case 'integrations':
        return <IntegrationSettings {...commonProps} />;
      case 'developer':
        return <DeveloperSettings {...commonProps} />;
      default:
        return <ProfileSettings {...commonProps} />;
    }
  };

  return (
    <form
      onSubmit={handleSave}
      className="w-full min-h-full px-3 sm:px-6 lg:px-10 py-6 lg:py-10 space-y-8"
    >
      {message && (
        <div className={`
          bg-cyan-500/10 border border-cyan-400/30 text-cyan-100 rounded-xl px-4 py-3
          transform transition-all duration-700 ease-out
          ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'}
        `}>
          {message}
        </div>
      )}

      {renderTabContent()}

      <div className={`
        flex justify-end
        transform transition-all duration-700 ease-out
        ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'}
      `} style={{ transitionDelay: '300ms' }}>
        <button
          type="submit"
          className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white px-6 py-3 rounded-full font-semibold hover:from-cyan-500 hover:to-blue-500 transition shadow-lg shadow-cyan-500/25 border border-cyan-400/30"
        >
          Save Changes
        </button>
      </div>
    </form>
  );
}